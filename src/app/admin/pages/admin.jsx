import { useState } from "react";
import Sidebar from "../components/sidebar/SideBar";
import DashboardCard from "../components/dashboardcard/DashboardCard";
import EventItem from "../components/eventitem/EventItem";
import styles from "./admin.module.scss";

import imgBHT from "../assets/images/hbt.png";
import imgDBP from "../assets/images/dbp.png";
import imgQThanh from "../assets/images/qthanh.png";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("events");
  const [showForm, setShowForm] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className={styles.fadeUp}>
            <h1 className={styles.title}>Dashboard</h1>
            <p className={styles.subtitle}>
              Tổng quan hệ thống – Cập nhật lúc 09:41 sáng nay
            </p>

            <div className={styles.kpiGrid}>
              <DashboardCard title="Tổng người dùng" value="2,418" />
              <DashboardCard title="Slide đã tạo" value="4,832" />
              <DashboardCard title="Truyện tranh" value="1,290" />
              <DashboardCard title="API Requests" value="8,247" />
            </div>

            <div className={styles.chartCard}>
              <h3>Lưu lượng sử dụng – 30 ngày qua</h3>
              <div className={styles.chartBars}>
                {[
                  40, 70, 45, 90, 65, 80, 30, 100, 50, 85, 40, 70, 45, 90, 65,
                  80, 30, 100, 50, 85,
                ].map((h, i) => (
                  <div
                    key={i}
                    className={styles.bar}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className={styles.activities}>
              <h3>Hoạt động gần đây</h3>
              <table className={styles.activityTable}>
                <thead>
                  <tr>
                    <th>Người dùng</th>
                    <th>Hành động</th>
                    <th>Thời gian</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Nguyễn Lan</td>
                    <td>Đăng ký tài khoản</td>
                    <td>12 Jan 2025</td>
                    <td style={{ color: "#84c794" }}>● Active</td>
                  </tr>
                  <tr>
                    <td>Trần Hùng</td>
                    <td>Đăng nhập</td>
                    <td>28 Feb 2025</td>
                    <td style={{ color: "#84c794" }}>● Active</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case "users":
        return (
          <div className={styles.fadeUp}>
            <h1 className={styles.title}>Quản lý người dùng</h1>
            <p className={styles.subtitle}>2,418 tài khoản đăng ký</p>

            <div className={styles.userToolbar}>
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc email..."
                className={styles.searchInput}
              />

              <select className={styles.filterSelect}>
                <option>Tất cả trạng thái</option>
                <option>Đang hoạt động</option>
                <option>Ngừng hoạt động</option>
              </select>
            </div>

            <table className={styles.adminTable}>
              <thead>
                <tr>
                  <th>Người dùng</th>
                  <th>Ngày đăng ký</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nguyễn Lan (lan.nguyen@email.com)</td>
                  <td>12 Jan 2025</td>
                  <td style={{ color: "#84c794" }}>● Active</td>
                  <td className={styles.actionCell}>
                    <button className={styles.btn_edit}>Sửa</button>
                    <button className={styles.btn_del}>Xóa</button>
                  </td>
                </tr>

                <tr>
                  <td>Trần Hùng (hung.tran@gmail.com)</td>
                  <td>28 Feb 2025</td>
                  <td style={{ color: "#84c794" }}>● Active</td>
                  <td className={styles.actionCell}>
                    <button className={styles.btn_edit}>Sửa</button>
                    <button className={styles.btn_del}>Xóa</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case "events":
        return (
          <div className={styles.fadeUp}>
            <h1 className={styles.title}>Sự kiện lịch sử</h1>
            <p className={styles.subtitle}>Quản lý thư viện sự kiện</p>

            <div className={styles.cmsGrid}>
              <div className={styles.eventWrapper}>
                <EventItem
                  title="Khởi nghĩa Hai Bà Trưng"
                  year="40 SCN"
                  status="Đã đăng"
                  image={imgBHT}
                />
                <div className={styles.hoverActions}>
                  <button className={styles.btn_edit}>Sửa</button>
                  <button className={styles.btn_del}>Xóa</button>
                </div>
              </div>

              <div className={styles.eventWrapper}>
                <EventItem
                  title="Chiến thắng Điện Biên Phủ"
                  year="1954"
                  status="Đã đăng"
                  image={imgDBP}
                />
                <div className={styles.hoverActions}>
                  <button className={styles.btn_edit}>Sửa</button>
                  <button className={styles.btn_del}>Xóa</button>
                </div>
              </div>

              <div className={styles.eventWrapper}>
                <EventItem
                  title="Đại phá quân Thanh"
                  year="1788"
                  status="Nháp"
                  image={imgQThanh}
                />
                <div className={styles.hoverActions}>
                  <button className={styles.btn_edit}>Sửa</button>
                  <button className={styles.btn_del}>Xóa</button>
                </div>
              </div>

              <div className={styles.addCard} onClick={() => setShowForm(true)}>
                <span className={styles.plus}>+</span>
                <p>Thêm sự kiện</p>
              </div>
            </div>

            {showForm && (
              <div className={styles.modalOverlay}>
                <div className={styles.modalBoxLarge}>
                  <h2>Đăng sự kiện lịch sử mới</h2>

                  <div className={styles.formGrid}>
                    <input placeholder="Tiêu đề sự kiện" />
                    <input placeholder="Mốc thời gian" />
                    <input placeholder="Nhân vật chính" />
                    <input placeholder="Địa điểm" />
                    <input placeholder="Danh mục" />
                    <input placeholder="Thời đại / Triều đại" />
                  </div>

                  <textarea rows="4" placeholder="Mô tả ngắn sự kiện" />

                  <textarea rows="6" placeholder="Nội dung chi tiết sự kiện" />

                  <textarea rows="4" placeholder="Ý nghĩa lịch sử" />

                  <div className={styles.uploadBox}>
                    <label>Ảnh đại diện sự kiện</label>
                    <input type="file" accept="image/*" />
                  </div>

                  <div className={styles.formActions}>
                    <button className={styles.btn_add}>Đăng sự kiện</button>
                    <button
                      className={styles.btn_close}
                      onClick={() => setShowForm(false)}
                    >
                      Đóng
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return <h1>Không có dữ liệu</h1>;
    }
  };

  return (
    <div className={styles.layout}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className={styles.content}>{renderContent()}</div>
    </div>
  );
}
