export type VehicleType = "oto" | "xemay" | "xedapdien";

export type SearchResult = {
  id: number;
  plate: string;
  vehicleType: VehicleType;
  status: "co-phat-nguoi" | "chua-phat-hien";
  violationTime: string;
  location: string;
  violation: string;
  updatedAt: string;
  amount?: string;
};

export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  coverImage: string;
  content: string[];
};

export const vehicleOptions = [
  { id: "oto" as const, label: "Ô tô" },
  { id: "xemay" as const, label: "Xe máy" },
  { id: "xedapdien" as const, label: "Xe đạp điện" }
];

export const mockSearchResults: SearchResult[] = [
  {
    id: 1,
    plate: "30K-12345",
    vehicleType: "oto",
    status: "co-phat-nguoi",
    violationTime: "14:23, 09/03/2026",
    location: "Nguyễn Trãi, Thanh Xuân, Hà Nội",
    violation: "Đi vào làn đường dành cho xe buýt",
    updatedAt: "Cập nhật 17/03/2026",
    amount: "1.200.000 VND"
  },
  {
    id: 2,
    plate: "59H1-45678",
    vehicleType: "xemay",
    status: "co-phat-nguoi",
    violationTime: "07:48, 12/03/2026",
    location: "Võ Văn Kiệt, Quận 1, TP. HCM",
    violation: "Vượt đèn đỏ",
    updatedAt: "Cập nhật 16/03/2026",
    amount: "900.000 VND"
  },
  {
    id: 3,
    plate: "50MD1-01234",
    vehicleType: "xedapdien",
    status: "chua-phat-hien",
    violationTime: "-",
    location: "Không có dữ liệu vi phạm",
    violation: "Chưa ghi nhận vi phạm người lái",
    updatedAt: "Cập nhật 18/03/2026"
  }
];

export const newsPosts: NewsPost[] = [
  {
    slug: "huong-dan-tra-cuu-phat-nguoi-online",
    title: "Hướng dẫn tra cứu phạt nguội online nhanh và dễ hiểu",
    excerpt:
      "Tổng hợp các bước tra cứu biển số ô tô, xe máy và xe đạp điện theo cách đơn giản, phù hợp với người dùng phổ thông.",
    category: "Hướng dẫn",
    publishedAt: "18/03/2026",
    readingTime: "4 phút đọc",
    coverImage:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Tra cứu phạt nguội online giúp chủ xe chủ động kiểm tra tình trạng vi phạm mà không cần đến trực tiếp cơ quan chức năng. Với một giao diện đơn giản, người dùng chỉ cần chọn loại phương tiện và nhập biển số.",
      "Sau khi tìm kiếm, hệ thống có thể hiển thị ngay thông tin vi phạm, địa điểm, thời gian và trạng thái xử lý. Khu vực kết quả nên được đặt ngay bên dưới form để người dùng không phải chuyển trang.",
      "Khi ghép backend, có thể bổ sung thêm lịch sử tra cứu, gợi ý cách nộp phạt và danh sách giấy tờ cần chuẩn bị để xử lý nhanh hơn."
    ]
  },
  {
    slug: "nhung-loi-thuong-gap-khi-xem-phat-nguoi",
    title: "Những lỗi thường gặp khi xem phạt nguội và cách xử lý",
    excerpt:
      "Người dùng thường nhập sai định dạng biển số, chọn nhầm loại xe hoặc bỏ qua các thông tin cập nhật từ hệ thống.",
    category: "Kinh nghiệm",
    publishedAt: "16/03/2026",
    readingTime: "3 phút đọc",
    coverImage:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Sai định dạng biển số là lỗi phổ biến nhất. Giao diện nên hỗ trợ viết hoa, bỏ khoảng trắng thừa và hướng dẫn ví dụ ngay tại ô nhập.",
      "Với các trường hợp không có dữ liệu, website cần phân biệt rõ là chưa có ghi nhận vi phạm hay đang tạm thời chưa đồng bộ dữ liệu.",
      "Ngoài ra, nên có một khu vực hỏi đáp ngắn để người dùng mới tiếp cận nhanh hơn và giảm bớt thao tác không cần thiết."
    ]
  },
  {
    slug: "goi-y-cach-thiet-ke-trang-home-tra-cuu",
    title: "Gợi ý cách thiết kế trang home tra cứu phạt nguội thân thiện",
    excerpt:
      "Trang chủ nên tập trung vào ô tìm kiếm, bố cục gọn, tạo cảm giác tin cậy và phần kết quả xuất hiện ngay sau thao tác.",
    category: "Thiết kế",
    publishedAt: "14/03/2026",
    readingTime: "5 phút đọc",
    coverImage:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    content: [
      "Người dùng tìm đến website phạt nguội thường có một mục tiêu rất rõ ràng là tra cứu nhanh. Vì vậy, giao diện trang chủ nên ưu tiên mức độ tập trung cao cho form.",
      "Thay vì đưa quá nhiều thành phần ở phần đầu, có thể dùng một hero rộng, heading ngắn, nút chọn loại xe rõ ràng và kết quả hiển thị ngay bên dưới.",
      "Khi cần mở rộng, website có thể bổ sung thêm tin tức, hướng dẫn xử lý vi phạm và các trang tĩnh mà vẫn giữ được cảm giác gọn gàng."
    ]
  }
];
