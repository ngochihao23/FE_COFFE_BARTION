import { Component, OnInit } from '@angular/core';

interface OrderItem {
  name: string;
  unit: string;
  quantity: number;
  price: number;
  createdAt: string;  // Thêm trường createdAt để lưu thời gian order món
}

interface Table {
  id: number;
  name: string;
  items: OrderItem[];
}

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  standalone: false
})
export class OrderPage implements OnInit {
  tables: Table[] = [];
  selectedTable: Table | null = null;

  // Chọn ngày giờ để xem order (mặc định là hiện tại)
  selectedDate: string = new Date().toISOString();

  serviceFee: number = 10000; // Phí dịch vụ mặc định

  ngOnInit(): void {
    // Khởi tạo danh sách bàn (6 bàn), items khởi tạo rỗng
    this.tables = [
      { id: 1, name: '01', items: [] },
      { id: 2, name: '02', items: [] },
      { id: 3, name: '03', items: [] },
      { id: 4, name: '04', items: [] },
      { id: 5, name: '05', items: [] },
      { id: 6, name: '06', items: [] }
    ];
  }

  // Khi chọn bàn
  selectTable(table: Table) {
    this.selectedTable = table;
    // Có thể reset ngày về hiện tại khi đổi bàn, nếu muốn:
    // this.selectedDate = new Date().toISOString();
  }

  // Lọc order của bàn theo ngày chọn (so sánh cùng ngày, bỏ giờ phút)
  getOrdersByDate(table: Table, dateString: string): OrderItem[] {
    const selDate = new Date(dateString);
    return table.items.filter(item => {
      const itemDate = new Date(item.createdAt);
      return itemDate.toDateString() === selDate.toDateString();
    });
  }

  // Thêm món vào order bàn, với createdAt = thời điểm thêm món
  addItemToTable(drink: { name: string; unit?: string; price: number }) {
    if (!this.selectedTable) return;

    // Tìm món đã tồn tại trong order cùng ngày
    const selDate = new Date(this.selectedDate).toDateString();

    // Tìm món cùng tên và cùng ngày (createdAt)
    const existing = this.selectedTable.items.find(i =>
      i.name === drink.name && new Date(i.createdAt).toDateString() === selDate
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      this.selectedTable.items.push({
        name: drink.name,
        unit: drink.unit || '', // nếu không có unit thì để rỗng
        quantity: 1,
        price: drink.price,
        createdAt: new Date(this.selectedDate).toISOString()  // Lưu thời gian theo selectedDate
      });
    }
  }

  // Tính tổng tiền cho các món order của ngày đang chọn
  getTotalPrice(): number {
    if (!this.selectedTable) return 0;
    const orders = this.getOrdersByDate(this.selectedTable, this.selectedDate);
    return orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Xóa món trong danh sách order của ngày đang chọn
  removeItem(index: number) {
    if (!this.selectedTable) return;

    // Lọc ra danh sách order của ngày đang chọn
    const orders = this.getOrdersByDate(this.selectedTable, this.selectedDate);

    if (index < 0 || index >= orders.length) return;

    // Xác định món thực tế trong items (dựa theo createdAt và name)
    const target = orders[index];
    const realIndex = this.selectedTable.items.findIndex(i =>
      i.name === target.name && i.createdAt === target.createdAt
    );

    if (realIndex !== -1) {
      this.selectedTable.items.splice(realIndex, 1);
    }
  }

  // Tăng số lượng món trong ngày đang chọn
  increaseQty(index: number) {
    if (!this.selectedTable) return;

    const orders = this.getOrdersByDate(this.selectedTable, this.selectedDate);
    if (index < 0 || index >= orders.length) return;

    const target = orders[index];
    const realIndex = this.selectedTable.items.findIndex(i =>
      i.name === target.name && i.createdAt === target.createdAt
    );
    if (realIndex !== -1) {
      this.selectedTable.items[realIndex].quantity += 1;
    }
  }

  // Giảm số lượng món trong ngày đang chọn
  decreaseQty(index: number) {
    if (!this.selectedTable) return;

    const orders = this.getOrdersByDate(this.selectedTable, this.selectedDate);
    if (index < 0 || index >= orders.length) return;

    const target = orders[index];
    const realIndex = this.selectedTable.items.findIndex(i =>
      i.name === target.name && i.createdAt === target.createdAt
    );

    if (realIndex !== -1 && this.selectedTable.items[realIndex].quantity > 1) {
      this.selectedTable.items[realIndex].quantity -= 1;
    }
  }

  // Thanh toán: xóa hết các món của ngày đang chọn trong bàn
  checkout() {
    if (!this.selectedTable) return;

    // Lọc lại items, loại bỏ những món thuộc ngày đang chọn
    this.selectedTable.items = this.selectedTable.items.filter(item => {
      return new Date(item.createdAt).toDateString() !== new Date(this.selectedDate).toDateString();
    });

    alert(`Thanh toán bàn ${this.selectedTable.name} thành công!`);

    // Có thể reset bàn nếu không còn món nào
    if (this.selectedTable.items.length === 0) {
      this.selectedTable = null;
    }
  }

  // Menu đồ uống (bạn có thể để unit nếu muốn)
  menu = [
    { id: 1, name: 'Trà sữa trân châu', price: 35000, imageUrl: '../assets/img/cf2.png', unit: 'ly' },
    { id: 2, name: 'Cà phê sữa đá', price: 25000, imageUrl: '../assets/img/cf1.png', unit: 'ly' },
    { id: 3, name: 'Capochino', price: 35000, imageUrl: '../assets/img/Coffee.png', unit: 'ly' },
    { id: 4, name: 'Motcha Latte', price: 25000, imageUrl: '../assets/img/cf4.png', unit: 'ly' },
    { id: 5, name: 'Matcha Latte', price: 35000, imageUrl: './assets/img/image 20.png', unit: 'ly' },
    { id: 6, name: 'Cootain Sữa ', price: 25000, imageUrl: './assets/img/cf2.png', unit: 'ly' }
  ];

  onDateChange($event: any) {
    this.selectedTable = null;

  }
}


