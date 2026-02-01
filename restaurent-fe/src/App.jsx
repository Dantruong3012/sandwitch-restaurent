import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
    const [condiments, setCondiments] = useState([]); // List món ăn để chọn
    const [selectedIds, setSelectedIds] = useState([]); // List ID đang chọn
    const [orders, setOrders] = useState([]); // [MỚI] List Order đã tạo

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // 1. Chạy khi load trang: Lấy cả Condiments lẫn Orders cũ
    useEffect(() => {
        fetchCondiments();
        fetchOrders(); // [MỚI] Gọi hàm lấy danh sách order
    }, []);

    // Hàm lấy danh sách Condiment (Gia vị)
    const fetchCondiments = async () => {
        try {
            const response = await axios.get("http://localhost:8080/restaurent/order/application/get-all-condiment");
            setCondiments(response.data);
        } catch (error) {
            console.error("Lỗi load condiments:", error);
        }
    };

    // [MỚI] Hàm lấy danh sách Order đã tạo từ Server
    const fetchOrders = async () => {
        try {
            const response = await axios.get("http://localhost:8080/restaurent/order/application/get-order-list");
            // Backend trả về mảng Order, mỗi Order chứa list condiments
            setOrders(response.data);
        } catch (error) {
            console.error("Lỗi load orders:", error);
        }
    };

    // Logic checkbox (Giữ nguyên)
    const handleCheckboxChange = (id) => {
        setSelectedIds((prev) => {
            if (prev.includes(id)) return prev.filter((item) => item !== id);
            else return [...prev, id];
        });
    };

    // Logic Select All (Giữ nguyên)
    const handleSelectAll = () => {
        if (selectedIds.length === condiments.length) setSelectedIds([]);
        else setSelectedIds(condiments.map((c) => c.id));
    };

    // Logic Save (Cập nhật: Sau khi save xong thì tải lại danh sách Order)
    const handleSave = async () => {
        if (selectedIds.length === 0) {
            setMessage("Bạn chưa chọn món nào cả!");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const response = await axios.post(
                "http://localhost:8080/restaurent/order/application/create-order-batch",
                selectedIds
            );

            setMessage("Lưu thành công! " + response.data);
            setSelectedIds([]);

            // [MỚI] Quan trọng: Gọi lại api get order để cập nhật danh sách ngay lập tức
            fetchOrders();

        } catch (error) {
            console.error("Lỗi lưu:", error);
            setMessage("Lỗi khi lưu dữ liệu lên server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            {/* --- PHẦN 1: TẠO ORDER MỚI --- */}
            <div className="section create-section">
                <h1>Create New Sandwich</h1>

                <div className="actions">
                    <button type="button" onClick={handleSelectAll} className="btn-select-all">
                        {condiments.length > 0 && selectedIds.length === condiments.length ? "Deselect All" : "Select All"}
                    </button>
                </div>

                <div className="checkbox-group">
                    {condiments && condiments.length > 0 ? (
                        condiments.map((item) => (
                            <label key={item.id} className="checkbox-label">
                                <input
                                    type="checkbox"
                                    value={item.id}
                                    checked={selectedIds.includes(item.id)}
                                    onChange={() => handleCheckboxChange(item.id)}
                                />
                                <span className="label-text">{item.condiment}</span>
                            </label>
                        ))
                    ) : (
                        <p>Đang tải dữ liệu...</p>
                    )}
                </div>

                <hr />

                <button className="btn-save" onClick={handleSave} disabled={loading}>
                    {loading ? "Saving..." : "Save Order"}
                </button>

                {message && <p className="message">{message}</p>}
            </div>

            {/* --- [MỚI] PHẦN 2: DANH SÁCH ORDER ĐÃ TẠO --- */}
            <div className="section list-section">
                <h2>Order History</h2>
                <div className="order-list">
                    {orders.length === 0 ? (
                        <p style={{fontStyle: 'italic', color: '#666'}}>Chưa có order nào được tạo.</p>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <strong>Order #{order.id}</strong>
                                    <span className="order-time">
                                        {/* Format ngày tháng cho đẹp */}
                                        {new Date(order.createdTime).toLocaleString()}
                                    </span>
                                </div>
                                <div className="order-body">
                                    <span>Includes: </span>
                                    {/* Logic hiển thị danh sách gia vị trong order */}
                                    {order.condiments && order.condiments.length > 0 ? (
                                        <div className="tags">
                                            {order.condiments.map((c) => (
                                                <span key={c.id} className="tag">{c.condiment}</span>
                                            ))}
                                        </div>
                                    ) : (
                                        <span style={{color: 'red'}}>Không có nhân (Lỗi data cũ)</span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;