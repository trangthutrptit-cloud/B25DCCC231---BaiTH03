# ShopMini — Bài tập thực hành 03 (TH01)

Ứng dụng cửa hàng mini bằng **React + TypeScript (Vite)**, quản lý state toàn cục bằng **Context API** và **Redux Toolkit**.

## Chạy dự án
```bash
npm install
npm run dev      # chạy dev
npm run build    # kiểm tra kiểu + build
```
Đăng nhập giả lập: username bất kỳ, password = `123456`.

## Dữ liệu để ở đâu và vì sao

| Dữ liệu | Nơi lưu | Lý do |
|---|---|---|
| Từ khoá ô tìm kiếm (`HomePage`) | `useState` | Chỉ dùng cục bộ trong một trang, không component nào khác cần. |
| Form đăng nhập (username, password, thông báo lỗi) | `useState` | Dữ liệu tạm của một form, bỏ đi sau khi submit. |
| Cờ `ordered` ở trang Thanh toán | `useState` | Chỉ để hiển thị thông báo thành công tại trang đó. |
| Theme sáng/tối | **Context** (`ThemeContext`) | Dùng chung nhiều nơi (Header, toàn app), ít thay đổi, không phức tạp → Context là đủ, tránh dư thừa Redux. |
| Người dùng đăng nhập (`user`, `login`, `logout`) | **Context** (`AuthContext`) | Cần ở Header, `ProtectedRoute`, trang Login/Checkout; logic đơn giản, ít cập nhật. |
| Danh sách sản phẩm + trạng thái `loading/succeeded/failed` | **Redux** (`productsSlice`) | Dữ liệu bất đồng bộ từ API, dùng ở nhiều trang (Home, Chi tiết); `createAsyncThunk` xử lý trạng thái chuẩn, tránh gọi API lặp lại. |
| Giỏ hàng (items, số lượng, tổng tiền) | **Redux** (`cartSlice`) | State nghiệp vụ thay đổi thường xuyên, nhiều component đọc/ghi (Header, Card, Cart, Checkout); selector tính toán dẫn xuất (tổng SL, tổng tiền) giúp tái sử dụng. |

## Ghi chú
- `/checkout` là protected route: chưa đăng nhập → chuyển `/login`, đăng nhập xong quay lại trang trước đó (truyền qua `location.state.from`).
- Không dùng `any`; `RootState`/`AppDispatch` và hook có kiểu (`useAppDispatch`, `useAppSelector`).
- API: https://fakestoreapi.com/products
