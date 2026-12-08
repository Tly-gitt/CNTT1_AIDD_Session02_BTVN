# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `d617794` | AcceptEdits | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus; test phần A qua; thử `' Done '` ra T3 và kiểm kết quả all là mảng mới |
| 2 | B | `278e29a` | AcceptEdits | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thay thân hàm countOverdueByAssignee; test phần B qua; thử 07/12 ra `{ Nam: 2, 'Chưa giao': 1 }`, 08/12 ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, Date không hợp lệ ném thông báo đúng |
| 3 | C | `7d0cebc` | AcceptEdits | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thay thân hàm renameTask; test phần C qua; thử tiêu đề được trim, danh sách gốc không đổi, tiêu đề rỗng/quá 60 ký tự và mã T9 có thông báo đúng |
| - | D | `5c692d2` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Diff chỉ thay thân hàm renderTabs; test phần D qua; thử `ACTIVE` ra thẻ Đang làm trong ngoặc vuông, `Done` và giá trị không hợp lệ chọn Tất cả |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Trong `todo-sprint`, chỉ sửa `src/filters.js`.

Hàm `filterByStatus(tasks, status)` trả các việc theo `status`: `'all'` là mọi việc, `'active'` là việc chưa xong, `'done'` là việc đã xong. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác là chưa xong. `status` bỏ khoảng trắng hai đầu và không phân biệt chữ hoa chữ thường. Giá trị khác ba giá trị trên, kể cả không truyền, `null`, số, thì lấy mọi việc, không báo lỗi. Luôn trả một mảng mới, giữ thứ tự của danh sách. Không đổi danh sách hoặc việc truyền vào.

### Lượt 2
Trong `todo-sprint`, chỉ sửa `src/report.js`.

Hàm `countOverdueByAssignee(tasks, now)` trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả `{}`. Việc quá hạn là việc chưa xong và có hạn (`due`, dạng `YYYY-MM-DD`) trước ngày của `now` theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (`null`, chuỗi rỗng, không có trường `due`) không tính. Tên người bỏ khoảng trắng hai đầu; trống hoặc không có thì ghi là `Chưa giao`. Dùng đúng thời điểm `now` được truyền vào. `now` không phải một ngày giờ hợp lệ thì ném `Error` với thông báo `Thời điểm không hợp lệ`. Không đổi danh sách hoặc việc truyền vào.

### Lượt 3
Trong `todo-sprint`, chỉ sửa `src/tasks.js`.

Hàm `renameTask(list, id, newTitle)` trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên. Nếu `newTitle` không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng thì ném `Error` với thông báo `Tiêu đề phải là chuỗi khác rỗng`. Nếu dài hơn 60 ký tự sau khi bỏ khoảng trắng thì ném `Error` với thông báo `Tiêu đề tối đa 60 ký tự`. Nếu không có việc mã `id` thì ném `Error` với thông báo `Không có việc <id>`. Danh sách gốc vẫn không đổi.

### Lượt 4
Trong `todo-sprint`, chỉ sửa `src/tabs.js`.

Hàm `renderTabs(tasks, current)` trả một chuỗi gồm ba thẻ theo thứ tự Tất cả, Đang làm, Đã xong; mỗi thẻ có số việc trong ngoặc tròn; giữa hai thẻ là ` · `. Thẻ đang chọn đặt trong ngoặc vuông. `current` hiểu như `status` của phần A: bỏ khoảng trắng hai đầu, không phân biệt chữ hoa thường, giá trị khác `all`, `active`, `done` thì chọn Tất cả. Một việc đã xong khi và chỉ khi `done === true`.
