window.apps = [
    // {
    //     id:1, name:"RSpace",
    //     icon:"/public/logos/rspace-512x512.png",
    //     version:"1.0.0", developer:"RegisH",
    //     category:"Ứng dụng", size:"5KB", downloads:"500K+", rating:"5",
    //     description:"RSpace • Không gian ứng dụng",
    //     downloadUrl:"#",
    //     hashtags: ["Công cụ", "Quản lý tác vụ và ứng dụng"],
    //     aliases: ["mc", "mine", "Craft", "building"],
    //     featured:true, new:true, popular: true
    // },
    // {
    //     id:2, name:"Wuthering Waves",
    //     icon:"/public/icons/wuwa/wuthering-waves.png",
    //     version:"3.3.2", developer:"HK KURO GAMES LIMITED",
    //     category:"Games", size:"1,1 GB", downloads:"10M+", rating:"4.9",
    //     description:"Phiên bản 3.3 'Tiếng vang từ tận cùng các thiên hà' đã chính thức ra mắt!",
    //     downloadUrl:"https://www.mediafire.com/file/2lefv73vnc6qota/Wuthering_Waves.apk/file?dkey=cv9gor8pw4n&r=1852",
    //     hashtags: ["Nhập vai", "Hành động", "Hoạt hình nhật bản", "Thế giới mở","Mô phỏng"],
    //     aliases: ["ww", "wuwa", "waves"],
    //     featured:false, new:true, popular: true
    // },
    // {
    //     id:3, name:"Neverness to Everness",
    //     icon:"/public/icons/nte/NTE.png",
    //     version:"1.0.7.70820", developer:"N2E",
    //     category:"Games", size:"907,5 MB", downloads:"5M+", rating:"4.9",
    //     description:"Sẵn lùng những điều kỳ lạ. Lang thang khắp thành phố. Tận hưởng từng khoảnh khắc.",
    //     downloadUrl:"https://www.mediafire.com/file/0ti0p4wjr5bixw7/NTE.apk/file?dkey=doiu29060fq&r=1140",
    //     hashtags: ["Nhập vai", "Hành động", "Hoạt hình nhật bản", "Thế giới mở","Mô phỏng"],
    //     aliases: ["nte"],
    //     featured:true, new:true, popular: true
    // },
    // {
    //     id:4, name:"Chi tiêu",
    //     icon:"/public/icons/finance/chi-tieu/chi-tieu.png",
    //     version:"1.0.0", developer:"RegisH",
    //     category:"Ứng dụng", size:"300KB", downloads:"3M+", rating:"4.8",
    //     description:"Quản lý tài chính thông minh với Chi Tiêu. Theo dõi thu chi hàng ngày, lập kế hoạch tiết kiệm và kiểm soát ngân sách cá nhân dễ dàng, hiệu quả.",
    //     downloadUrl:"/public/app/chi-tieu.apk",
    //     hashtags: ["Tiện ích", "Tài chính", "Ngân sách"],
    //     aliases: ["Tiết kiệm", "Tài chính", "Ngân sách", "phí"],
    //     featured:true, new:false, popular: true
    // },
    // {
    //     id:5, name:"Genshin Impact · Cloud",
    //     icon:"/public/icons/games/genshin/cloud.jpg",
    //     version:"6.6.0", developer:"COGNOSPHERE PTE. LTD.",
    //     category:"Games", size:"81,4MB", downloads:"1M+", rating:"4.1",
    //     description:"Khám phá thế giới phiêu lưu Tải xuống phiên bản mới nhất của Genshin Impact · Cloud 6.6.0 để ngay lập tức tận hưởng các tính năng và cập nhật mới!",
    //     downloadUrl:"https://d.apkpure.com/b/APK/com.hoyoverse.cloudgames.GenshinImpact?version=latest",
    //     hashtags: ["Nhập vai", "Hành động", "Hoạt hình nhật bản", "Thế giới mở","Mô phỏng"],
    //     aliases: "Genshin",
    //     featured:false, new:false, popular: true
    // },
    // {
    //     id:6, name:"Crafting and Building",
    //     icon:"/public/icons/games/mc/crafting.jpeg",
    //     version:"1.21.131.1", developer:"GeneRe",
    //     category:"Games", size:"102 MB", downloads:"100M+", rating:"3.9",
    //     description:"Crafting and Building - Trò chơi sinh tồn di động chơi cùng bạn bè.",
    //     downloadUrl:"https://www.mediafire.com/file/kc6fo4vqnygwc2g/crafting-and-building.apk/file?dkey=xehvibwje7t&r=42",
    //     hashtags: ["Sinh tồn", "Chiến thuật", "Thế giới mở","Mô phỏng","#offline","Đồ hoạ pixel"],
    //     aliases: ["mc", "mine", "Craft", "building"],
    //     featured:false, new:false, popular: true
    // },
];

window.dispatchEvent(new CustomEvent('appsReady', { detail: window.apps }));
console.log('Broadcast event appsReady');
console.log('Apps is load:', window.apps.length);

// do not use this file Look for the "featured" section in the app.js file.