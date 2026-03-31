import { Component } from '@angular/core';

interface DrinkOption {
  id: number;
  label: string;
  price: number;
  image: string;
  selected?: boolean;
}

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Table {
  id: number;
  name: string;
  people: number;
  isPaid: boolean;
  items: OrderItem[];
}

@Component({
  selector: 'app-table',
  templateUrl: './table.page.html',
  styleUrls: ['./table.page.scss'],
  standalone:false
})
export class TablePage {
  searchTerm: string = '';
  filterStatus: 'all' | 'empty' | 'occupied' = 'all';

  drinkOptions: DrinkOption[] = [
    { id: 1, label: 'Espresso', price: 30000, image: 'assets/drinks/espresso.jpg' },
    { id: 2, label: 'Cappuccino', price: 40000, image: 'assets/drinks/cappuccino.jpg' },
    { id: 3, label: 'Latte', price: 45000, image: 'assets/drinks/latte.jpg' },
    { id: 4, label: 'Trà chanh', price: 25000, image: 'assets/drinks/trachanh.jpg' },
  ];

  tables: Table[] = [
    {
      id: 1,
      name: '1',
      people: 0,
      isPaid: false,
      items: [],
    },
    {
      id: 2,
      name: '2',
      people: 2,
      isPaid: false,
      items: [
        { name: 'Espresso', quantity: 1, price: 30000 },
        { name: 'Trà chanh', quantity: 2, price: 25000 },
      ],
    },
    // thêm bàn nếu cần
  ];

  constructor() {}

  // Lọc bàn theo từ khóa và trạng thái
  filteredTables(): Table[] {
    return this.tables.filter((table) => {
      // Lọc theo searchTerm (tìm theo tên bàn)
      const matchesSearch = this.searchTerm
        ? table.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        : true;

      // Lọc theo trạng thái
      const matchesStatus =
        this.filterStatus === 'all'
          ? true
          : this.filterStatus === 'empty'
            ? table.people === 0
            : table.people > 0;

      return matchesSearch && matchesStatus;
    });
  }

  updatePeople(tableId: number, newPeople: any) {
    const people = Number(newPeople);
    if (isNaN(people) || people < 0) {
      return;
    }
    const table = this.tables.find((t) => t.id === tableId);
    if (table) {
      table.people = people;
    }
  }

  removeItem(tableId: number, itemName: string) {
    const table = this.tables.find((t) => t.id === tableId);
    if (table) {
      table.items = table.items.filter((item) => item.name !== itemName);
    }
  }

  getTotalPrice(table: Table): number {
    return table.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  togglePaid(tableId: number) {
    const table = this.tables.find((t) => t.id === tableId);
    if (table) {
      table.isPaid = !table.isPaid;
    }
  }

  // Thêm món đã chọn từ drinkOptions vào bàn
  addItemsToOrder(tableId: number) {
    const table = this.tables.find((t) => t.id === tableId);
    if (!table) return;

    const selectedDrinks = this.drinkOptions.filter((drink) => drink.selected);
    for (const drink of selectedDrinks) {
      // Kiểm tra xem món đã tồn tại trong bàn chưa
      const existingItem = table.items.find((item) => item.name === drink.label);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        table.items.push({
          name: drink.label,
          quantity: 1,
          price: drink.price,
        });
      }
      // Reset chọn món
      drink.selected = false;
    }
  }

  checkout(tableId: number) {
    const table = this.tables.find((t) => t.id === tableId);
    if (!table) return;

    // Ví dụ xử lý thanh toán
    if (table.items.length === 0) {
      alert('Bàn chưa có món để thanh toán!');
      return;
    }

    // Xử lý thanh toán (ví dụ reset bàn)
    table.isPaid = true;
    table.people = 0;
    table.items = [];

    alert(`Thanh toán thành công cho bàn ${table.name}`);
  }
}
