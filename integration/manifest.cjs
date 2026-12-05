const path = require("node:path");
const root = path.resolve(__dirname, "..");
const folder = "Automation Testing Project - Group 15";
const members = [
  {
    id: "22130275",
    name: "Trịnh Quang Thông",
    dir: "22130275_TrinhQuangThong",
    kind: "playwright",
    expected: 83,
    functions: [
      "Trang chi tiết sản phẩm",
      "So sánh sản phẩm",
      "Đánh giá sản phẩm",
    ],
  },
  {
    id: "23130216",
    name: "Quách Hồng Nhân",
    dir: "23130216_QuachHongNhan",
    kind: "playwright",
    expected: 86,
    functions: ["Build PC", "Sforum", "Store Locator"],
  },
  {
    id: "22130326",
    name: "Phạm Vũ Tiến Vinh",
    dir: "22130326_PhamVuTienVinh",
    kind: "playwright",
    expected: 64,
    functions: ["Search & Filter", "Cart", "Smember"],
    limitations: [
      "Dữ liệu có 64 ID nhưng source nhận diện 63, thiếu TC_Filter_15.",
      "Các export Ghost Inspector chủ yếu kiểm tra thao tác/trang còn mở, chưa có đủ assertion nghiệp vụ theo Expected.",
    ],
  },
  {
    id: "22130243",
    name: "Võ Đại Thành Tài",
    dir: "22130243_VoDaiThanhTai",
    kind: "standalone",
    expected: 90,
    functions: ["Installment", "TradeIn", "Checkout Form"],
  },
  {
    id: "22130100",
    name: "Lê Quang Huy",
    dir: "22130100_LeQuangHuy",
    kind: "python",
    expected: 81,
    functions: ["AccountManagement", "AddressBook", "StoreLocator"],
    limitations: [
      "Chỉ StoreLocator có runner acceptance 31 TC. Hai module AccountManagement/AddressBook chỉ có demo defect, còn thiếu runner cho 50 TC.",
      "StoreLocator có các nhánh FAIL/Actual viết cố định theo lỗi cũ; cần chủ script rà lại, không coi mọi lý do trong JSON là nguyên nhân website đã xác minh.",
    ],
  },
].map((m) => ({ ...m, path: path.join(root, folder, m.dir) }));
module.exports = { root, members };
