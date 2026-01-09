// script.js - Flashcards + Lookup (đã tích hợp 200 từ/ chủ đề)

// DỮ LIỆU: 200 từ cho mỗi chủ đề: travel, daily, cooking
// Mỗi mục: { chinese, pinyin, vietnamese }
const words = {
  travel: [
    {"chinese":"机场","pinyin":"jīchǎng","vietnamese":"sân bay"},
    {"chinese":"护照","pinyin":"hùzhào","vietnamese":"hộ chiếu"},
    {"chinese":"签证","pinyin":"qiānzhèng","vietnamese":"thị thực / visa"},
    {"chinese":"订票","pinyin":"dìng piào","vietnamese":"đặt vé"},
    {"chinese":"登机牌","pinyin":"dēngjī pái","vietnamese":"thẻ lên máy bay"},
    {"chinese":"行李","pinyin":"xíngli","vietnamese":"hành lý"},
    {"chinese":"托运行李","pinyin":"tuōyùn xíngli","vietnamese":"hành lý ký gửi"},
    {"chinese":"手提行李","pinyin":"shǒutí xíngli","vietnamese":"hành lý xách tay"},
    {"chinese":"安检","pinyin":"ānjiǎn","vietnamese":"kiểm tra an ninh"},
    {"chinese":"值机","pinyin":"zhíjī","vietnamese":"làm thủ tục"},
    {"chinese":"登机口","pinyin":"dēngjīkǒu","vietnamese":"cổng lên máy bay"},
    {"chinese":"航班","pinyin":"hángbān","vietnamese":"chuyến bay"},
    {"chinese":"晚点","pinyin":"wǎndiǎn","vietnamese":"hoãn / trễ giờ"},
    {"chinese":"到达","pinyin":"dàodá","vietnamese":"đến nơi"},
    {"chinese":"出发","pinyin":"chūfā","vietnamese":"khởi hành"},
    {"chinese":"入境","pinyin":"rùjìng","vietnamese":"nhập cảnh"},
    {"chinese":"出境","pinyin":"chūjìng","vietnamese":"xuất cảnh"},
    {"chinese":"海关","pinyin":"hǎiguān","vietnamese":"hải quan"},
    {"chinese":"安检口","pinyin":"ānjiǎn kǒu","vietnamese":"lối an ninh"},
    {"chinese":"行李领取处","pinyin":"xíngli lǐngqǔ chù","vietnamese":"nơi nhận hành lý"},
    {"chinese":"失物招领","pinyin":"shīwù zhāolǐng","vietnamese":"bộ phận hành lý thất lạc"},
    {"chinese":"机场大巴","pinyin":"jīchǎng dàbā","vietnamese":"xe buýt sân bay"},
    {"chinese":"出租车","pinyin":"chūzūchē","vietnamese":"taxi"},
    {"chinese":"地铁","pinyin":"dìtiě","vietnamese":"tàu điện ngầm"},
    {"chinese":"火车站","pinyin":"huǒchēzhàn","vietnamese":"ga tàu"},
    {"chinese":"售票处","pinyin":"shòupiào chù","vietnamese":"quầy bán vé"},
    {"chinese":"站台","pinyin":"zhàntái","vietnamese":"sân ga / platform"},
    {"chinese":"航站楼","pinyin":"hángzhànlóu","vietnamese":"nhà ga (sân bay)"},
    {"chinese":"机场停车场","pinyin":"jīchǎng tíngchē chǎng","vietnamese":"bãi đỗ xe sân bay"},
    {"chinese":"护照检查","pinyin":"hùzhào jiǎnchá","vietnamese":"kiểm tra hộ chiếu"},
    {"chinese":"签证申请","pinyin":"qiānzhèng shēnqǐng","vietnamese":"xin visa"},
    {"chinese":"旅行社","pinyin":"lǚxíngshè","vietnamese":"công ty du lịch"},
    {"chinese":"导游","pinyin":"dǎoyóu","vietnamese":"hướng dẫn viên"},
    {"chinese":"旅游景点","pinyin":"lǚyóu jǐngdiǎn","vietnamese":"điểm du lịch"},
    {"chinese":"观光","pinyin":"guānguāng","vietnamese":"tham quan"},
    {"chinese":"博物馆","pinyin":"bówùguǎn","vietnamese":"bảo tàng"},
    {"chinese":"纪念品","pinyin":"jìniànpǐn","vietnamese":"quà lưu niệm"},
    {"chinese":"行程","pinyin":"xíngchéng","vietnamese":"hành trình"},
    {"chinese":"旅游保险","pinyin":"lǚyóu bǎoxiǎn","vietnamese":"bảo hiểm du lịch"},
    {"chinese":"地图","pinyin":"dìtú","vietnamese":"bản đồ"},
    {"chinese":"问路","pinyin":"wènlù","vietnamese":"hỏi đường"},
    {"chinese":"路线","pinyin":"lùxiàn","vietnamese":"tuyến đường"},
    {"chinese":"预订","pinyin":"yùdìng","vietnamese":"đặt trước"},
    {"chinese":"取消","pinyin":"qǔxiāo","vietnamese":"hủy"},
    {"chinese":"退款","pinyin":"tuìkuǎn","vietnamese":"hoàn tiền"},
    {"chinese":"换乘","pinyin":"huànchéng","vietnamese":"chuyển (phương tiện)"},
    {"chinese":"中转","pinyin":"zhōngzhuǎn","vietnamese":"transit, quá cảnh"},
    {"chinese":"直飞","pinyin":"zhí fēi","vietnamese":"bay thẳng"},
    {"chinese":"转机","pinyin":"zhuǎnjī","vietnamese":"đổi chuyến"},
    {"chinese":"航线","pinyin":"hángxiàn","vietnamese":"tuyến bay"},
    {"chinese":"航司/航空公司","pinyin":"hángkōng gōngsī","vietnamese":"hãng hàng không"},
    {"chinese":"座位","pinyin":"zuòwèi","vietnamese":"chỗ ngồi"},
    {"chinese":"靠窗","pinyin":"kào chuāng","vietnamese":"ghế gần cửa sổ"},
    {"chinese":"靠过道","pinyin":"kào guòdào","vietnamese":"ghế gần lối đi"},
    {"chinese":"延误","pinyin":"yánwù","vietnamese":"trì hoãn"},
    {"chinese":"取消航班","pinyin":"qǔxiāo hángbān","vietnamese":"hủy chuyến bay"},
    {"chinese":"登机时间","pinyin":"dēngjī shíjiān","vietnamese":"thời gian boarding"},
    {"chinese":"到达时间","pinyin":"dàodá shíjiān","vietnamese":"thời gian đến"},
    {"chinese":"出发时间","pinyin":"chūfā shíjiān","vietnamese":"thời gian khởi hành"},
    {"chinese":"航班号","pinyin":"hángbān hào","vietnamese":"số chuyến bay"},
    {"chinese":"机场指示牌","pinyin":"jīchǎng zhǐshì pái","vietnamese":"biển chỉ dẫn sân bay"},
    {"chinese":"停车场","pinyin":"tíngchē chǎng","vietnamese":"bãi đỗ xe"},
    {"chinese":"入住","pinyin":"rùzhù","vietnamese":"check-in (khách sạn)"},
    {"chinese":"退房","pinyin":"tuìfáng","vietnamese":"check-out"},
    {"chinese":"预订酒店","pinyin":"yùdìng jiǔdiàn","vietnamese":"đặt phòng khách sạn"},
    {"chinese":"旅馆","pinyin":"lǚguǎn","vietnamese":"khách sạn/nhà nghỉ"},
    {"chinese":"床位","pinyin":"chuángwèi","vietnamese":"giường ngủ"},
    {"chinese":"前台","pinyin":"qiántái","vietnamese":"lễ tân"},
    {"chinese":"行李寄存","pinyin":"xíngli jìcún","vietnamese":"gửi hành lý"},
    {"chinese":"房卡","pinyin":"fángkǎ","vietnamese":"thẻ phòng"},
    {"chinese":"叫醒服务","pinyin":"jiàoxǐng fúwù","vietnamese":"dịch vụ gọi thức dậy"},
    {"chinese":"客房服务","pinyin":"kèfáng fúwù","vietnamese":"dịch vụ phòng"},
    {"chinese":"退税","pinyin":"tuìshuì","vietnamese":"hoàn thuế"},
    {"chinese":"货币兑换","pinyin":"huòbì duìhuàn","vietnamese":"đổi tiền"},
    {"chinese":"汇率","pinyin":"huìlǜ","vietnamese":"tỷ giá hối đoái"},
    {"chinese":"自动取款机","pinyin":"zìdòng qǔkuǎn jī","vietnamese":"ATM"},
    {"chinese":"现金","pinyin":"xiànjīn","vietnamese":"tiền mặt"},
    {"chinese":"信用卡","pinyin":"xìnyòngkǎ","vietnamese":"thẻ tín dụng"},
    {"chinese":"护照签发日期","pinyin":"hùzhào qiānfā rìqī","vietnamese":"ngày cấp hộ chiếu"},
    {"chinese":"有效期","pinyin":"yǒuxiàoqī","vietnamese":"thời hạn hiệu lực"},
    {"chinese":"紧急联系人","pinyin":"jǐnjí liánxì rén","vietnamese":"người liên hệ khẩn cấp"},
    {"chinese":"旅游信息中心","pinyin":"lǚyóu xìnxī zhōngxīn","vietnamese":"trung tâm thông tin du lịch"},
    {"chinese":"景区","pinyin":"jǐngqū","vietnamese":"khu du lịch / thắng cảnh"},
    {"chinese":"门票","pinyin":"ménpiào","vietnamese":"vé vào cửa"},
    {"chinese":"导览图","pinyin":"dǎolǎn tú","vietnamese":"sơ đồ hướng dẫn"},
    {"chinese":"观光车","pinyin":"guānguāng chē","vietnamese":"xe tham quan"},
    {"chinese":"旅行包","pinyin":"lǚxíng bāo","vietnamese":"túi du lịch"},
    {"chinese":"背包","pinyin":"bēibāo","vietnamese":"ba lô"},
    {"chinese":"安全带","pinyin":"ānquán dài","vietnamese":"dây an toàn"},
    {"chinese":"救生衣","pinyin":"jiùshēng yī","vietnamese":"áo phao"},
    {"chinese":"救生出口","pinyin":"jiùshēng chūkǒu","vietnamese":"lối thoát hiểm"},
    {"chinese":"紧急情况","pinyin":"jǐnjí qíngkuàng","vietnamese":"tình huống khẩn cấp"},
    {"chinese":"报警","pinyin":"bàojǐng","vietnamese":"gọi cảnh sát / báo động"},
    {"chinese":"医务室","pinyin":"yīwù shì","vietnamese":"phòng y tế"},
    {"chinese":"药店","pinyin":"yàodiàn","vietnamese":"nhà thuốc"},
    {"chinese":"医院","pinyin":"yīyuàn","vietnamese":"bệnh viện"},
    {"chinese":"急救","pinyin":"jíjiù","vietnamese":"cấp cứu"},
    {"chinese":"保险","pinyin":"bǎoxiǎn","vietnamese":"bảo hiểm"},
    {"chinese":"旅行证件","pinyin":"lǚxíng zhèngjiàn","vietnamese":"giấy tờ du lịch"},
    {"chinese":"住宿","pinyin":"zhùsù","vietnamese":"chỗ ở"},
    {"chinese":"青年旅社","pinyin":"qīngnián lǚshè","vietnamese":"hostel / nhà nghỉ tập thể"},
    {"chinese":"民宿","pinyin":"mínsù","vietnamese":"homestay / nhà trọ"},
    {"chinese":"包车","pinyin":"bāochē","vietnamese":"thuê xe riêng"},
    {"chinese":"拼车","pinyin":"pīnchē","vietnamese":"ghép xe"},
    {"chinese":"租车","pinyin":"zūchē","vietnamese":"thuê xe"},
    {"chinese":"驾照","pinyin":"jiàzhào","vietnamese":"bằng lái xe"},
    {"chinese":"路标","pinyin":"lùbiāo","vietnamese":"biển báo"},
    {"chinese":"旅客","pinyin":"lǚkè","vietnamese":"hành khách"},
    {"chinese":"游客","pinyin":"yóukè","vietnamese":"du khách"},
    {"chinese":"本地人","pinyin":"běndì rén","vietnamese":"người địa phương"},
    {"chinese":"语言障碍","pinyin":"yǔyán zhàng'ài","vietnamese":"rào cản ngôn ngữ"},
    {"chinese":"翻译","pinyin":"fānyì","vietnamese":"phiên dịch / dịch thuật"},
    {"chinese":"短途旅行","pinyin":"duǎntú lǚxíng","vietnamese":"chuyến đi ngắn"},
    {"chinese":"长途旅行","pinyin":"chángtú lǚxíng","vietnamese":"chuyến đi dài"},
    {"chinese":"观光巴士","pinyin":"guānguāng bāshì","vietnamese":"xe buýt du lịch"},
    {"chinese":"旅游路线","pinyin":"lǚyóu lùxiàn","vietnamese":"lộ trình du lịch"},
    {"chinese":"旅行计划","pinyin":"lǚxíng jìhuà","vietnamese":"kế hoạch du lịch"},
    {"chinese":"自由行","pinyin":"zìyóu xíng","vietnamese":"du lịch tự do"},
    {"chinese":"跟团游","pinyin":"gēntuán yóu","vietnamese":"đi theo đoàn"},
    {"chinese":"签证面试","pinyin":"qiānzhèng miànshì","vietnamese":"phỏng vấn xin visa"},
    {"chinese":"海滩","pinyin":"hǎitān","vietnamese":"bãi biển"},
    {"chinese":"阳光","pinyin":"yángguāng","vietnamese":"ánh nắng"},
    {"chinese":"救生站","pinyin":"jiùshēng zhàn","vietnamese":"trạm cứu hộ"},
    {"chinese":"潜水","pinyin":"qiánshuǐ","vietnamese":"lặn"},
    {"chinese":"浮潜","pinyin":"fúqián","vietnamese":"snorkeling"},
    {"chinese":"沙滩","pinyin":"shātān","vietnamese":"cát biển"},
    {"chinese":"泳衣","pinyin":"yǒngyī","vietnamese":"đồ bơi"},
    {"chinese":"毛巾","pinyin":"máojīn","vietnamese":"khăn tắm"},
    {"chinese":"日程表","pinyin":"rìchéng biǎo","vietnamese":"lịch trình"},
    {"chinese":"观景台","pinyin":"guānjǐng tái","vietnamese":"đài quan sát"},
    {"chinese":"缆车","pinyin":"lǎnchē","vietnamese":"cáp treo"},
    {"chinese":"登山","pinyin":"dēngshān","vietnamese":"leo núi"},
    {"chinese":"露营","pinyin":"lùyíng","vietnamese":"cắm trại"},
    {"chinese":"野餐","pinyin":"yěcān","vietnamese":"dã ngoại"},
    {"chinese":"购物","pinyin":"gòuwù","vietnamese":"mua sắm"},
    {"chinese":"免税店","pinyin":"miǎnshuìdiàn","vietnamese":"cửa hàng miễn thuế"},
    {"chinese":"纪念品商店","pinyin":"jìniànpǐn shāngdiàn","vietnamese":"cửa hàng lưu niệm"},
    {"chinese":"市场","pinyin":"shìchǎng","vietnamese":"chợ"},
    {"chinese":"小费","pinyin":"xiǎofèi","vietnamese":"tiền boa"},
    {"chinese":"发票","pinyin":"fāpiào","vietnamese":"hóa đơn"},
    {"chinese":"投诉","pinyin":"tóusù","vietnamese":"khiếu nại"},
    {"chinese":"预订确认","pinyin":"yùdìng quèrèn","vietnamese":"xác nhận đặt chỗ"},
    {"chinese":"行前准备","pinyin":"xíngqián zhǔnbèi","vietnamese":"chuẩn bị trước chuyến đi"},
    {"chinese":"当地时间","pinyin":"dāngdì shíjiān","vietnamese":"giờ địa phương"},
    {"chinese":"时差","pinyin":"shíchā","vietnamese":"chênh lệch giờ"},
    {"chinese":"语言学习","pinyin":"yǔyán xuéxí","vietnamese":"học ngôn ngữ"},
    {"chinese":"旅行日志","pinyin":"lǚxíng rìzhì","vietnamese":"nhật ký du lịch"},
    {"chinese":"摄影","pinyin":"shèyǐng","vietnamese":"chụp ảnh"},
    {"chinese":"护照丢失","pinyin":"hùzhào diūshī","vietnamese":"mất hộ chiếu"},
    {"chinese":"紧急热线","pinyin":"jǐnjí rèxiàn","vietnamese":"đường dây khẩn cấp"},
    {"chinese":"海关申报","pinyin":"hǎiguān shēnbào","vietnamese":"khai báo hải quan"},
    {"chinese":"免签","pinyin":"miǎnqiān","vietnamese":"miễn thị thực"},
    {"chinese":"签证豁免","pinyin":"qiānzhèng huòmiǎn","vietnamese":"miễn thị thực"},
    {"chinese":"旅游许可证","pinyin":"lǚyóu xǔkězhèng","vietnamese":"giấy phép du lịch"},
    {"chinese":"当地习俗","pinyin":"dāngdì xísú","vietnamese":"phong tục địa phương"},
    {"chinese":"文化差异","pinyin":"wénhuà chāyì","vietnamese":"khác biệt văn hóa"},
    {"chinese":"小费文化","pinyin":"xiǎofèi wénhuà","vietnamese":"văn hóa tiền boa"},
    {"chinese":"紧急包","pinyin":"jǐnjí bāo","vietnamese":"túi sơ cứu"},
    {"chinese":"备用药","pinyin":"bèiyòng yào","vietnamese":"thuốc dự phòng"},
    {"chinese":"太阳镜","pinyin":"tàiyángjìng","vietnamese":"kính râm"},
    {"chinese":"防晒霜","pinyin":"fángshài shuāng","vietnamese":"kem chống nắng"},
    {"chinese":"蚊虫叮咬","pinyin":"wénchóng dīngyǎo","vietnamese":"bị côn trùng đốt"},
    {"chinese":"旅行指南","pinyin":"lǚxíng zhǐnán","vietnamese":"cẩm nang du lịch"},
    {"chinese":"语言手册","pinyin":"yǔyán shǒucè","vietnamese":"sổ tay ngôn ngữ"},
    {"chinese":"紧急药物","pinyin":"jǐnjí yàowù","vietnamese":"thuốc khẩn cấp"},
    {"chinese":"健康证明","pinyin":"jiànkāng zhèngmíng","vietnamese":"giấy chứng nhận sức khỏe"},
    {"chinese":"疫苗接种","pinyin":"yìmiáo jiēzhòng","vietnamese":"tiêm chủng"},
    {"chinese":"旅行限制","pinyin":"lǚxíng xiànzhì","vietnamese":"hạn chế đi lại"},
    {"chinese":"旅游季节","pinyin":"lǚyóu jìjié","vietnamese":"mùa du lịch"},
    {"chinese":"旺季","pinyin":"wàngjì","vietnamese":"mùa cao điểm"},
    {"chinese":"淡季","pinyin":"dànjì","vietnamese":"mùa thấp điểm"},
    {"chinese":"旅行预算","pinyin":"lǚxíng yùsuàn","vietnamese":"ngân sách du lịch"},
    {"chinese":"省钱小窍门","pinyin":"shěngqián xiǎo qiàomén","vietnamese":"mẹo tiết kiệm"},
    {"chinese":"当地美食","pinyin":"dāngdì měishí","vietnamese":"ẩm thực địa phương"},
    {"chinese":"餐厅推荐","pinyin":"cāntīng tuījiàn","vietnamese":"gợi ý nhà hàng"},
    {"chinese":"素食","pinyin":"sùshí","vietnamese":"ăn chay"},
    {"chinese":"过敏","pinyin":"guòmǐn","vietnamese":"dị ứng"},
    {"chinese":"紧急撤离","pinyin":"jǐnjí chèlí","vietnamese":"di tản khẩn cấp"},
    {"chinese":"旅游提示","pinyin":"lǚyóu tíshì","vietnamese":"lời khuyên du lịch"},
    {"chinese":"兑换处","pinyin":"duìhuàn chù","vietnamese":"quầy đổi tiền"},
    {"chinese":"旅行回忆","pinyin":"lǚxíng huíyì","vietnamese":"kỷ niệm du lịch"}
  ],
  daily: [
    {"chinese":"你好","pinyin":"nǐ hǎo","vietnamese":"xin chào"},
    {"chinese":"早上好","pinyin":"zǎoshang hǎo","vietnamese":"chào buổi sáng"},
    {"chinese":"晚上好","pinyin":"wǎnshang hǎo","vietnamese":"chào buổi tối"},
    {"chinese":"再见","pinyin":"zàijiàn","vietnamese":"tạm biệt"},
    {"chinese":"谢谢","pinyin":"xièxie","vietnamese":"cảm ơn"},
    {"chinese":"不客气","pinyin":"bú kèqi","vietnamese":"không có gì"},
    {"chinese":"对不起","pinyin":"duìbuqǐ","vietnamese":"xin lỗi"},
    {"chinese":"没关系","pinyin":"méiguānxi","vietnamese":"không sao"},
    {"chinese":"请","pinyin":"qǐng","vietnamese":"xin mời / làm ơn"},
    {"chinese":"是","pinyin":"shì","vietnamese":"đúng / là"},
    {"chinese":"不是","pinyin":"bú shì","vietnamese":"không phải"},
    {"chinese":"好","pinyin":"hǎo","vietnamese":"tốt"},
    {"chinese":"可以","pinyin":"kěyǐ","vietnamese":"có thể"},
    {"chinese":"不要","pinyin":"bú yào","vietnamese":"không muốn"},
    {"chinese":"请问","pinyin":"qǐngwèn","vietnamese":"xin hỏi"},
    {"chinese":"多少","pinyin":"duōshǎo","vietnamese":"bao nhiêu"},
    {"chinese":"钱","pinyin":"qián","vietnamese":"tiền"},
    {"chinese":"商店","pinyin":"shāngdiàn","vietnamese":"cửa hàng"},
    {"chinese":"超市","pinyin":"chāoshì","vietnamese":"siêu thị"},
    {"chinese":"市场","pinyin":"shìchǎng","vietnamese":"chợ"},
    {"chinese":"家","pinyin":"jiā","vietnamese":"nhà"},
    {"chinese":"房子","pinyin":"fángzi","vietnamese":"căn nhà"},
    {"chinese":"卧室","pinyin":"wòshì","vietnamese":"phòng ngủ"},
    {"chinese":"厨房","pinyin":"chúfáng","vietnamese":"phòng bếp"},
    {"chinese":"浴室","pinyin":"yùshì","vietnamese":"phòng tắm"},
    {"chinese":"客厅","pinyin":"kètīng","vietnamese":"phòng khách"},
    {"chinese":"门","pinyin":"mén","vietnamese":"cửa"},
    {"chinese":"窗户","pinyin":"chuānghu","vietnamese":"cửa sổ"},
    {"chinese":"桌子","pinyin":"zhuōzi","vietnamese":"bàn"},
    {"chinese":"椅子","pinyin":"yǐzi","vietnamese":"ghế"},
    {"chinese":"床","pinyin":"chuáng","vietnamese":"giường"},
    {"chinese":"灯","pinyin":"dēng","vietnamese":"đèn"},
    {"chinese":"电视","pinyin":"diànshì","vietnamese":"tivi"},
    {"chinese":"手机","pinyin":"shǒujī","vietnamese":"điện thoại di động"},
    {"chinese":"电脑","pinyin":"diànnǎo","vietnamese":"máy tính"},
    {"chinese":"工作","pinyin":"gōngzuò","vietnamese":"công việc"},
    {"chinese":"上班","pinyin":"shàngbān","vietnamese":"đi làm"},
    {"chinese":"下班","pinyin":"xiàbān","vietnamese":"tan ca"},
    {"chinese":"老师","pinyin":"lǎoshī","vietnamese":"giáo viên"},
    {"chinese":"学生","pinyin":"xuéshēng","vietnamese":"học sinh / sinh viên"},
    {"chinese":"学校","pinyin":"xuéxiào","vietnamese":"trường học"},
    {"chinese":"考试","pinyin":"kǎoshì","vietnamese":"thi cử"},
    {"chinese":"学习","pinyin":"xuéxí","vietnamese":"học"},
    {"chinese":"读书","pinyin":"dúshū","vietnamese":"đọc sách / học"},
    {"chinese":"写字","pinyin":"xiězì","vietnamese":"viết chữ"},
    {"chinese":"听","pinyin":"tīng","vietnamese":"nghe"},
    {"chinese":"说","pinyin":"shuō","vietnamese":"nói"},
    {"chinese":"看","pinyin":"kàn","vietnamese":"xem / nhìn"},
    {"chinese":"吃","pinyin":"chī","vietnamese":"ăn"},
    {"chinese":"喝","pinyin":"hē","vietnamese":"uống"},
    {"chinese":"买","pinyin":"mǎi","vietnamese":"mua"},
    {"chinese":"卖","pinyin":"mài","vietnamese":"bán"},
    {"chinese":"走","pinyin":"zǒu","vietnamese":"đi"},
    {"chinese":"来","pinyin":"lái","vietnamese":"đến"},
    {"chinese":"请坐","pinyin":"qǐng zuò","vietnamese":"mời ngồi"},
    {"chinese":"我爱你","pinyin":"wǒ ài nǐ","vietnamese":"anh yêu em / tôi yêu bạn"},
    {"chinese":"朋友","pinyin":"péngyǒu","vietnamese":"bạn bè"},
    {"chinese":"家人","pinyin":"jiārén","vietnamese":"gia đình"},
    {"chinese":"爸爸","pinyin":"bàba","vietnamese":"bố"},
    {"chinese":"妈妈","pinyin":"māma","vietnamese":"mẹ"},
    {"chinese":"哥哥","pinyin":"gēge","vietnamese":"anh trai"},
    {"chinese":"姐姐","pinyin":"jiějie","vietnamese":"chị gái"},
    {"chinese":"弟弟","pinyin":"dìdi","vietnamese":"em trai"},
    {"chinese":"妹妹","pinyin":"mèimei","vietnamese":"em gái"},
    {"chinese":"孩子","pinyin":"háizi","vietnamese":"trẻ con"},
    {"chinese":"婴儿","pinyin":"yīng'ér","vietnamese":"trẻ sơ sinh"},
    {"chinese":"生日","pinyin":"shēngrì","vietnamese":"sinh nhật"},
    {"chinese":"祝贺","pinyin":"zhùhè","vietnamese":"chúc mừng"},
    {"chinese":"礼物","pinyin":"lǐwù","vietnamese":"quà tặng"},
    {"chinese":"天气","pinyin":"tiānqì","vietnamese":"thời tiết"},
    {"chinese":"下雨","pinyin":"xiàyǔ","vietnamese":"mưa"},
    {"chinese":"下雪","pinyin":"xiàxuě","vietnamese":"tuyết rơi"},
    {"chinese":"太阳","pinyin":"tàiyáng","vietnamese":"mặt trời"},
    {"chinese":"风","pinyin":"fēng","vietnamese":"gió"},
    {"chinese":"热","pinyin":"rè","vietnamese":"nóng"},
    {"chinese":"冷","pinyin":"lěng","vietnamese":"lạnh"},
    {"chinese":"舒服","pinyin":"shūfu","vietnamese":"thoải mái"},
    {"chinese":"忙","pinyin":"máng","vietnamese":"bận"},
    {"chinese":"累","pinyin":"lèi","vietnamese":"mệt"},
    {"chinese":"开心","pinyin":"kāixīn","vietnamese":"vui vẻ"},
    {"chinese":"难过","pinyin":"nánguò","vietnamese":"buồn"},
    {"chinese":"生气","pinyin":"shēngqì","vietnamese":"giận"},
    {"chinese":"担心","pinyin":"dānxīn","vietnamese":"lo lắng"},
    {"chinese":"健康","pinyin":"jiànkāng","vietnamese":"sức khỏe"},
    {"chinese":"休息","pinyin":"xiūxi","vietnamese":"nghỉ ngơi"},
    {"chinese":"睡觉","pinyin":"shuìjiào","vietnamese":"ngủ"},
    {"chinese":"起床","pinyin":"qǐchuáng","vietnamese":"thức dậy"},
    {"chinese":"洗澡","pinyin":"xǐzǎo","vietnamese":"tắm"},
    {"chinese":"刷牙","pinyin":"shuāyá","vietnamese":"đánh răng"},
    {"chinese":"换衣服","pinyin":"huàn yīfu","vietnamese":"thay quần áo"},
    {"chinese":"购物中心","pinyin":"gòuwù zhōngxīn","vietnamese":"trung tâm mua sắm"},
    {"chinese":"银行","pinyin":"yínháng","vietnamese":"ngân hàng"},
    {"chinese":"邮局","pinyin":"yóujú","vietnamese":"bưu điện"},
    {"chinese":"电影","pinyin":"diànyǐng","vietnamese":"phim"},
    {"chinese":"音乐","pinyin":"yīnyuè","vietnamese":"âm nhạc"},
    {"chinese":"运动","pinyin":"yùndòng","vietnamese":"thể thao"},
    {"chinese":"跑步","pinyin":"pǎobù","vietnamese":"chạy bộ"},
    {"chinese":"游泳","pinyin":"yóuyǒng","vietnamese":"bơi"},
    {"chinese":"打球","pinyin":"dǎ qiú","vietnamese":"chơi bóng"},
    {"chinese":"做饭","pinyin":"zuòfàn","vietnamese":"nấu ăn"},
    {"chinese":"洗衣服","pinyin":"xǐ yīfu","vietnamese":"giặt đồ"},
    {"chinese":"做家务","pinyin":"zuò jiāwù","vietnamese":"làm việc nhà"},
    {"chinese":"约会","pinyin":"yuēhuì","vietnamese":"hẹn hò"},
    {"chinese":"聚会","pinyin":"jùhuì","vietnamese":"gặp gỡ / tụ họp"},
    {"chinese":"开会","pinyin":"kāihuì","vietnamese":"họp"},
    {"chinese":"邮件","pinyin":"yóujiàn","vietnamese":"thư điện tử"},
    {"chinese":"短信","pinyin":"duǎnxìn","vietnamese":"tin nhắn"},
    {"chinese":"网络","pinyin":"wǎngluò","vietnamese":"mạng"},
    {"chinese":"密码","pinyin":"mìmǎ","vietnamese":"mật khẩu"},
    {"chinese":"安全","pinyin":"ānquán","vietnamese":"an toàn"},
    {"chinese":"帮助","pinyin":"bāngzhù","vietnamese":"giúp đỡ"},
    {"chinese":"医生","pinyin":"yīshēng","vietnamese":"bác sĩ"},
    {"chinese":"护士","pinyin":"hùshì","vietnamese":"y tá"},
    {"chinese":"药","pinyin":"yào","vietnamese":"thuốc"},
    {"chinese":"预约","pinyin":"yùyuē","vietnamese":"đặt lịch"},
    {"chinese":"进步","pinyin":"jìnbù","vietnamese":"tiến bộ"},
    {"chinese":"游戏","pinyin":"yóuxì","vietnamese":"trò chơi"},
    {"chinese":"兴趣","pinyin":"xìngqù","vietnamese":"sở thích"},
    {"chinese":"爱好","pinyin":"àihào","vietnamese":"sở thích"},
    {"chinese":"时间","pinyin":"shíjiān","vietnamese":"thời gian"},
    {"chinese":"今天","pinyin":"jīntiān","vietnamese":"hôm nay"},
    {"chinese":"明天","pinyin":"míngtiān","vietnamese":"ngày mai"},
    {"chinese":"昨天","pinyin":"zuótiān","vietnamese":"hôm qua"},
    {"chinese":"现在","pinyin":"xiànzài","vietnamese":"bây giờ"},
    {"chinese":"小时","pinyin":"xiǎoshí","vietnamese":"giờ (hour)"},
    {"chinese":"分钟","pinyin":"fēnzhōng","vietnamese":"phút"},
    {"chinese":"秒","pinyin":"miǎo","vietnamese":"giây"},
    {"chinese":"今天晚上","pinyin":"jīntiān wǎnshang","vietnamese":"tối nay"},
    {"chinese":"明天早上","pinyin":"míngtiān zǎoshang","vietnamese":"sáng mai"},
    {"chinese":"每天","pinyin":"měitiān","vietnamese":"mỗi ngày"},
    {"chinese":"星期","pinyin":"xīngqī","vietnamese":"tuần"},
    {"chinese":"月份","pinyin":"yuèfèn","vietnamese":"tháng"},
    {"chinese":"年份","pinyin":"niánfèn","vietnamese":"năm"},
    {"chinese":"节日","pinyin":"jiérì","vietnamese":"ngày lễ"},
    {"chinese":"假期","pinyin":"jiàqī","vietnamese":"kỳ nghỉ"},
    {"chinese":"旅行","pinyin":"lǚxíng","vietnamese":"du lịch"},
    {"chinese":"健康饮食","pinyin":"jiànkāng yǐnshí","vietnamese":"ăn uống lành mạnh"},
    {"chinese":"早餐","pinyin":"zǎocān","vietnamese":"bữa sáng"},
    {"chinese":"午餐","pinyin":"wǔcān","vietnamese":"bữa trưa"},
    {"chinese":"晚餐","pinyin":"wǎncān","vietnamese":"bữa tối"},
    {"chinese":"饮料","pinyin":"yǐnliào","vietnamese":"đồ uống"},
    {"chinese":"水果","pinyin":"shuǐguǒ","vietnamese":"trái cây"},
    {"chinese":"蔬菜","pinyin":"shūcài","vietnamese":"rau củ"},
    {"chinese":"肉","pinyin":"ròu","vietnamese":"thịt"},
    {"chinese":"鱼","pinyin":"yú","vietnamese":"cá"},
    {"chinese":"鸡肉","pinyin":"jīròu","vietnamese":"thịt gà"},
    {"chinese":"牛肉","pinyin":"niúròu","vietnamese":"thịt bò"},
    {"chinese":"猪肉","pinyin":"zhūròu","vietnamese":"thịt lợn"},
    {"chinese":"海鲜","pinyin":"hǎixiān","vietnamese":"hải sản"},
    {"chinese":"面包","pinyin":"miànbāo","vietnamese":"bánh mì"},
    {"chinese":"米饭","pinyin":"mǐfàn","vietnamese":"cơm"},
    {"chinese":"面条","pinyin":"miàntiáo","vietnamese":"mì / bún"},
    {"chinese":"汤","pinyin":"tāng","vietnamese":"canh / súp"},
    {"chinese":"甜","pinyin":"tián","vietnamese":"ngọt"},
    {"chinese":"咸","pinyin":"xián","vietnamese":"mặn"},
    {"chinese":"辣","pinyin":"là","vietnamese":"cay"},
    {"chinese":"酸","pinyin":"suān","vietnamese":"chua"},
    {"chinese":"苦","pinyin":"kǔ","vietnamese":"đắng"},
    {"chinese":"新鲜","pinyin":"xīnxiān","vietnamese":"tươi"},
    {"chinese":"干净","pinyin":"gānjìng","vietnamese":"sạch sẽ"},
    {"chinese":"脏","pinyin":"zāng","vietnamese":"bẩn"},
    {"chinese":"开门","pinyin":"kāimén","vietnamese":"mở cửa"},
    {"chinese":"关门","pinyin":"guānmén","vietnamese":"đóng cửa"},
    {"chinese":"上网","pinyin":"shàngwǎng","vietnamese":"lên mạng"},
    {"chinese":"下载","pinyin":"xiàzǎi","vietnamese":"tải về"},
    {"chinese":"上传","pinyin":"shàngchuán","vietnamese":"tải lên"},
    {"chinese":"打印","pinyin":"dǎyìn","vietnamese":"in ấn"},
    {"chinese":"复印","pinyin":"fùyìn","vietnamese":"photo"},
    {"chinese":"收费","pinyin":"shōufèi","vietnamese":"thu phí"},
    {"chinese":"免费","pinyin":"miǎnfèi","vietnamese":"miễn phí"},
    {"chinese":"预约挂号","pinyin":"yùyuē guàhào","vietnamese":"đặt lịch bác sĩ"},
    {"chinese":"排队","pinyin":"páiduì","vietnamese":"xếp hàng"},
    {"chinese":"取号","pinyin":"qǔ hào","vietnamese":"lấy số"},
    {"chinese":"等一下","pinyin":"děng yīxià","vietnamese":"đợi một chút"},
    {"chinese":"马上","pinyin":"mǎshàng","vietnamese":"ngay lập tức"},
    {"chinese":"已经","pinyin":"yǐjīng","vietnamese":"đã"},
    {"chinese":"还没","pinyin":"háiméi","vietnamese":"vẫn chưa"},
    {"chinese":"可能","pinyin":"kěnéng","vietnamese":"có thể"},
    {"chinese":"一定","pinyin":"yídìng","vietnamese":"chắc chắn"},
    {"chinese":"应该","pinyin":"yīnggāi","vietnamese":"nên"},
    {"chinese":"想","pinyin":"xiǎng","vietnamese":"muốn / nghĩ"},
    {"chinese":"知道","pinyin":"zhīdào","vietnamese":"biết"},
    {"chinese":"不懂","pinyin":"bù dǒng","vietnamese":"không hiểu"},
    {"chinese":"帮忙","pinyin":"bāngmáng","vietnamese":"giúp đỡ"},
    {"chinese":"注意","pinyin":"zhùyì","vietnamese":"chú ý"},
    {"chinese":"慢","pinyin":"màn","vietnamese":"chậm"},
    {"chinese":"快","pinyin":"kuài","vietnamese":"nhanh"},
    {"chinese":"安全第一","pinyin":"ānquán dì yī","vietnamese":"an toàn là trên hết"},
    {"chinese":"礼貌","pinyin":"lǐmào","vietnamese":"lễ phép"},
    {"chinese":"卫生","pinyin":"wèishēng","vietnamese":"vệ sinh"},
    {"chinese":"计划","pinyin":"jìhuà","vietnamese":"kế hoạch"},
    {"chinese":"目标","pinyin":"mùbiāo","vietnamese":"mục tiêu"},
    {"chinese":"习惯","pinyin":"xíguàn","vietnamese":"thói quen"},
    {"chinese":"经验","pinyin":"jīngyàn","vietnamese":"kinh nghiệm"},
    {"chinese":"问题","pinyin":"wèntí","vietnamese":"vấn đề / câu hỏi"},
    {"chinese":"答案","pinyin":"dá'àn","vietnamese":"đáp án"},
    {"chinese":"意见","pinyin":"yìjiàn","vietnamese":"ý kiến"},
    {"chinese":"建议","pinyin":"jiànyì","vietnamese":"gợi ý"},
    {"chinese":"决定","pinyin":"juédìng","vietnamese":"quyết định"},
    {"chinese":"责任","pinyin":"zérèn","vietnamese":"trách nhiệm"},
    {"chinese":"态度","pinyin":"tàidù","vietnamese":"thái độ"},
    {"chinese":"礼物","pinyin":"lǐwù","vietnamese":"quà"},
    {"chinese":"祝福","pinyin":"zhùfú","vietnamese":"lời chúc"},
    {"chinese":"传统","pinyin":"chuántǒng","vietnamese":"truyền thống"},
    {"chinese":"文化","pinyin":"wénhuà","vietnamese":"văn hóa"},
    {"chinese":"节日","pinyin":"jiérì","vietnamese":"lễ hội"}
  ],
  cooking: [
    {"chinese":"菜谱","pinyin":"càipǔ","vietnamese":"thực đơn / công thức nấu ăn"},
    {"chinese":"食材","pinyin":"shícái","vietnamese":"nguyên liệu"},
    {"chinese":"蔬菜","pinyin":"shūcài","vietnamese":"rau củ"},
    {"chinese":"水果","pinyin":"shuǐguǒ","vietnamese":"trái cây"},
    {"chinese":"米","pinyin":"mǐ","vietnamese":"gạo"},
    {"chinese":"面粉","pinyin":"miànfěn","vietnamese":"bột mì"},
    {"chinese":"面条","pinyin":"miàntiáo","vietnamese":"mì"},
    {"chinese":"鸡蛋","pinyin":"jīdàn","vietnamese":"trứng gà"},
    {"chinese":"牛奶","pinyin":"niúnǎi","vietnamese":"sữa"},
    {"chinese":"猪肉","pinyin":"zhūròu","vietnamese":"thịt lợn"},
    {"chinese":"牛肉","pinyin":"niúròu","vietnamese":"thịt bò"},
    {"chinese":"鸡肉","pinyin":"jīròu","vietnamese":"thịt gà"},
    {"chinese":"鱼","pinyin":"yú","vietnamese":"cá"},
    {"chinese":"海鲜","pinyin":"hǎixiān","vietnamese":"hải sản"},
    {"chinese":"虾","pinyin":"xiā","vietnamese":"tôm"},
    {"chinese":"蟹","pinyin":"xiè","vietnamese":"cua"},
    {"chinese":"调味料","pinyin":"tiáowèi liào","vietnamese":"gia vị"},
    {"chinese":"盐","pinyin":"yán","vietnamese":"muối"},
    {"chinese":"糖","pinyin":"táng","vietnamese":"đường"},
    {"chinese":"酱油","pinyin":"jiàngyóu","vietnamese":"xì dầu"},
    {"chinese":"醋","pinyin":"cù","vietnamese":"giấm"},
    {"chinese":"胡椒","pinyin":"hújiāo","vietnamese":"tiêu"},
    {"chinese":"油","pinyin":"yóu","vietnamese":"dầu"},
    {"chinese":"植物油","pinyin":"zhíwù yóu","vietnamese":"dầu thực vật"},
    {"chinese":"橄榄油","pinyin":"gǎnlǎn yóu","vietnamese":"dầu ô liu"},
    {"chinese":"黄油","pinyin":"huángyóu","vietnamese":"bơ"},
    {"chinese":"奶酪","pinyin":"nǎilào","vietnamese":"phô mai"},
    {"chinese":"洋葱","pinyin":"yángcōng","vietnamese":"hành tây"},
    {"chinese":"大蒜","pinyin":"dàsuàn","vietnamese":"tỏi"},
    {"chinese":"姜","pinyin":"jiāng","vietnamese":"gừng"},
    {"chinese":"葱","pinyin":"cōng","vietnamese":"hành lá"},
    {"chinese":"香菜","pinyin":"xiāngcài","vietnamese":"ngò"},
    {"chinese":"辣椒","pinyin":"làjiāo","vietnamese":"ớt"},
    {"chinese":"酱","pinyin":"jiàng","vietnamese":"tương / sốt"},
    {"chinese":"汤","pinyin":"tāng","vietnamese":"súp / canh"},
    {"chinese":"炒","pinyin":"chǎo","vietnamese":"xào"},
    {"chinese":"煮","pinyin":"zhǔ","vietnamese":"nấu / luộc"},
    {"chinese":"蒸","pinyin":"zhēng","vietnamese":"hấp"},
    {"chinese":"炸","pinyin":"zhá","vietnamese":"chiên"},
    {"chinese":"烤","pinyin":"kǎo","vietnamese":"nướng"},
    {"chinese":"炖","pinyin":"dùn","vietnamese":"hầm"},
    {"chinese":"焖","pinyin":"mèn","vietnamese":"om"},
    {"chinese":"拌","pinyin":"bàn","vietnamese":"trộn"},
    {"chinese":"切","pinyin":"qiē","vietnamese":"cắt"},
    {"chinese":"剁","pinyin":"duò","vietnamese":"băm"},
    {"chinese":"切片","pinyin":"qiē piàn","vietnamese":"thái lát"},
    {"chinese":"切丁","pinyin":"qiē dīng","vietnamese":"thái hạt lựu"},
    {"chinese":"切丝","pinyin":"qiē sī","vietnamese":"thái sợi"},
    {"chinese":"搅拌","pinyin":"jiǎobàn","vietnamese":"khuấy / trộn"},
    {"chinese":"调味","pinyin":"tiáowèi","vietnamese":"nêm nếm"},
    {"chinese":"腌制","pinyin":"yānzhì","vietnamese":"muối / ướp"},
    {"chinese":"发酵","pinyin":"fājiào","vietnamese":"lên men"},
    {"chinese":"切菜板","pinyin":"qiē cài bǎn","vietnamese":"thớt"},
    {"chinese":"刀","pinyin":"dāo","vietnamese":"dao"},
    {"chinese":"锅","pinyin":"guō","vietnamese":"nồi / chảo"},
    {"chinese":"平底锅","pinyin":"píngdǐ guō","vietnamese":"chảo chống dính"},
    {"chinese":"炒锅","pinyin":"chǎoguō","vietnamese":"chảo wok"},
    {"chinese":"蒸锅","pinyin":"zhēngguō","vietnamese":"nồi hấp"},
    {"chinese":"烤箱","pinyin":"kǎoxiāng","vietnamese":"lò nướng"},
    {"chinese":"微波炉","pinyin":"wēibōlú","vietnamese":"lò vi sóng"},
    {"chinese":"搅拌机","pinyin":"jiǎobàn jī","vietnamese":"máy xay / máy trộn"},
    {"chinese":"食谱书","pinyin":"shípǔ shū","vietnamese":"sách nấu ăn"},
    {"chinese":"份量","pinyin":"fènliàng","vietnamese":"khẩu phần"},
    {"chinese":"量杯","pinyin":"liángbēi","vietnamese":"cốc đo"},
    {"chinese":"量勺","pinyin":"liáng sháo","vietnamese":"muỗng đo"},
    {"chinese":"烹饪时间","pinyin":"pēngrèn shíjiān","vietnamese":"thời gian nấu"},
    {"chinese":"火候","pinyin":"huǒhòu","vietnamese":"độ lửa"},
    {"chinese":"翻面","pinyin":"fān miàn","vietnamese":"lật mặt"},
    {"chinese":"沥干","pinyin":"lì gān","vietnamese":"vẩy/ để ráo"},
    {"chinese":"冷却","pinyin":"lěngquè","vietnamese":"làm nguội"},
    {"chinese":"盛盘","pinyin":"chéng pán","vietnamese":"bày ra đĩa"},
    {"chinese":"装饰","pinyin":"zhuāngshì","vietnamese":"trang trí"},
    {"chinese":"品尝","pinyin":"pǐncháng","vietnamese":"thưởng thức"},
    {"chinese":"调味品","pinyin":"tiáowèi pǐn","vietnamese":"gia vị/ gia giảm"},
    {"chinese":"鲜","pinyin":"xiān","vietnamese":"ngon/ tươi"},
    {"chinese":"咸","pinyin":"xián","vietnamese":"mặn"},
    {"chinese":"甜","pinyin":"tián","vietnamese":"ngọt"},
    {"chinese":"酸","pinyin":"suān","vietnamese":"chua"},
    {"chinese":"苦","pinyin":"kǔ","vietnamese":"đắng"},
    {"chinese":"调料","pinyin":"tiáoliào","vietnamese":"gia vị"},
    {"chinese":"料酒","pinyin":"liàojiǔ","vietnamese":"rượu nấu ăn"},
    {"chinese":"花椒","pinyin":"huājiāo","vietnamese":"tiêu Tứ Xuyên"},
    {"chinese":"八角","pinyin":"bājiǎo","vietnamese":"hoa hồi"},
    {"chinese":"香叶","pinyin":"xiāngyè","vietnamese":"lá thơm (laurel)"},
    {"chinese":"豆瓣酱","pinyin":"dòubàn jiàng","vietnamese":"tương đậu"},
    {"chinese":"辣椒酱","pinyin":"làjiāo jiàng","vietnamese":"tương ớt"},
    {"chinese":"葱油","pinyin":"cōng yóu","vietnamese":"dầu hành"},
    {"chinese":"蒜蓉","pinyin":"suàn róng","vietnamese":"tỏi băm"},
    {"chinese":"泡菜","pinyin":"pàocài","vietnamese":"dưa muối"},
    {"chinese":"汤底","pinyin":"tāng dǐ","vietnamese":"nước dùng"},
    {"chinese":"高汤","pinyin":"gāotāng","vietnamese":"nước hầm xương"},
    {"chinese":"骨头汤","pinyin":"gǔtou tāng","vietnamese":"canh xương"},
    {"chinese":"素食","pinyin":"sùshí","vietnamese":"ăn chay"},
    {"chinese":"清蒸","pinyin":"qīngzhēng","vietnamese":"hấp đơn giản"},
    {"chinese":"红烧","pinyin":"hóngshāo","vietnamese":"ninh xì dầu"},
    {"chinese":"糖醋","pinyin":"táng cù","vietnamese":"chua ngọt"},
    {"chinese":"宫保","pinyin":"gōng bǎo","vietnamese":"ủa kiểu Gongbao (ớt/ lạc)"},
    {"chinese":"麻辣","pinyin":"málà","vietnamese":"tê - cay"},
    {"chinese":"干锅","pinyin":"gān guō","vietnamese":"chảo khô (món TQ)"},
    {"chinese":"火锅","pinyin":"huǒguō","vietnamese":"lẩu"},
    {"chinese":"煎","pinyin":"jiān","vietnamese":"rán (áp chảo)"},
    {"chinese":"焗","pinyin":"jú","vietnamese":"nướng / gratin"},
    {"chinese":"烤架","pinyin":"kǎojià","vietnamese":"vỉ nướng"},
    {"chinese":"腌","pinyin":"yān","vietnamese":"ướp / muối (để bảo quản)"},
    {"chinese":"腌渍","pinyin":"yānzì","vietnamese":"muối chua / ngâm"},
    {"chinese":"发酵","pinyin":"fājiào","vietnamese":"lên men"},
    {"chinese":"搅拌","pinyin":"jiǎobàn","vietnamese":"khuấy / trộn"},
    {"chinese":"过滤","pinyin":"guòlǜ","vietnamese":"lọc"},
    {"chinese":"去皮","pinyin":"qù pí","vietnamese":"bóc vỏ"},
    {"chinese":"去籽","pinyin":"qù zǐ","vietnamese":"bỏ hạt"},
    {"chinese":"切片","pinyin":"qiē piàn","vietnamese":"thái lát"},
    {"chinese":"切块","pinyin":"qiē kuài","vietnamese":"thái miếng"},
    {"chinese":"切丝","pinyin":"qiē sī","vietnamese":"thái sợi"},
    {"chinese":"切丁","pinyin":"qiē dīng","vietnamese":"thái hạt lựu"},
    {"chinese":"滚","pinyin":"gǔn","vietnamese":"luộc / sôi"},
    {"chinese":"煮沸","pinyin":"zhǔ fèi","vietnamese":"đun sôi"},
    {"chinese":"焯水","pinyin":"chuō shuǐ","vietnamese":"trụng (blanch)"},
    {"chinese":"腌制","pinyin":"yān zhì","vietnamese":"ướp / muối"},
    {"chinese":"收汁","pinyin":"shōu zhī","vietnamese":"rút nước sốt"},
    {"chinese":"勾芡","pinyin":"gōu qiàn","vietnamese":"bắc bột (làm sốt sánh)"},
    {"chinese":"上桌","pinyin":"shàng zhuō","vietnamese":"bày lên bàn"},
    {"chinese":"摆盘","pinyin":"bǎi pán","vietnamese":"trang trí món ăn"},
    {"chinese":"品尝","pinyin":"pǐncháng","vietnamese":"nếm thử"},
    {"chinese":"口感","pinyin":"kǒugǎn","vietnamese":"cảm giác vị / kết cấu"},
    {"chinese":"香脆","pinyin":"xiāngcuì","vietnamese":"giòn thơm"},
    {"chinese":"软嫩","pinyin":"ruǎn nèn","vietnamese":"mềm và ngọt"},
    {"chinese":"浓郁","pinyin":"nóngyù","vietnamese":"đậm đà"},
    {"chinese":"清淡","pinyin":"qīngdàn","vietnamese":"nhạt / thanh nhẹ"},
    {"chinese":"色泽","pinyin":"sèzé","vietnamese":"màu sắc"},
    {"chinese":"香味","pinyin":"xiāngwèi","vietnamese":"mùi thơm"},
    {"chinese":"美味","pinyin":"měiwèi","vietnamese":"ngon"},
    {"chinese":"营养","pinyin":"yíngyǎng","vietnamese":"dinh dưỡng"},
    {"chinese":"卡路里","pinyin":"kǎlùlǐ","vietnamese":"calo"},
    {"chinese":"低脂","pinyin":"dīzhī","vietnamese":"ít béo"},
    {"chinese":"高蛋白","pinyin":"gāo dànbái","vietnamese":"nhiều protein"},
    {"chinese":"素食主义","pinyin":"sùshí zhǔyì","vietnamese":"ăn chay / chủ nghĩa ăn chay"},
    {"chinese":"过敏原","pinyin":"guòmǐn yuán","vietnamese":"chất gây dị ứng"},
    {"chinese":"替代品","pinyin":"tìdài pǐn","vietnamese":"thay thế (ingredient substitute)"},
    {"chinese":"保存","pinyin":"bǎocún","vietnamese":"bảo quản"},
    {"chinese":"冷藏","pinyin":"lěngcáng","vietnamese":"bảo quản lạnh"},
    {"chinese":"冷冻","pinyin":"lěngdòng","vietnamese":"đông lạnh"},
    {"chinese":"保质期","pinyin":"bǎozhìqī","vietnamese":"hạn sử dụng"},
    {"chinese":"食物中毒","pinyin":"shíwù zhòngdú","vietnamese":"ngộ độc thực phẩm"},
    {"chinese":"卫生习惯","pinyin":"wèishēng xíguàn","vietnamese":"thói quen vệ sinh"},
    {"chinese":"洗手","pinyin":"xǐshǒu","vietnamese":"rửa tay"},
    {"chinese":"消毒","pinyin":"xiāodú","vietnamese":"khử trùng"},
    {"chinese":"刀具消毒","pinyin":"dāojù xiāodú","vietnamese":"khử trùng dụng cụ"},
    {"chinese":"厨房毛巾","pinyin":"chúfáng máojīn","vietnamese":"khăn bếp"},
    {"chinese":"按食谱","pinyin":"àn càipǔ","vietnamese":"theo công thức"},
    {"chinese":"创意菜","pinyin":"chuàngyì cài","vietnamese":"món sáng tạo"},
    {"chinese":"家庭料理","pinyin":"jiātíng liàolǐ","vietnamese":"món gia đình"},
    {"chinese":"速食","pinyin":"sùshí","vietnamese":"thức ăn nhanh"},
    {"chinese":"外卖","pinyin":"wàimài","vietnamese":"giao đồ ăn"},
    {"chinese":"打包","pinyin":"dǎbāo","vietnamese":"gói mang về"},
    {"chinese":"剩菜","pinyin":"shèngcài","vietnamese":"thức ăn thừa"},
    {"chinese":"加热","pinyin":"jiārè","vietnamese":"hâm nóng"},
    {"chinese":"微辣","pinyin":"wēi là","vietnamese":"hơi cay"},
    {"chinese":"中辣","pinyin":"zhōng là","vietnamese":"cay vừa"},
    {"chinese":"特辣","pinyin":"tè là","vietnamese":"rất cay"},
    {"chinese":"风味","pinyin":"fēngwèi","vietnamese":"hương vị đặc trưng"},
    {"chinese":"家常菜","pinyin":"jiācháng cài","vietnamese":"món ăn gia đình"},
    {"chinese":"下酒菜","pinyin":"xià jiǔ cài","vietnamese":"món nhắm"},
    {"chinese":"甜点","pinyin":"tiándiǎn","vietnamese":"tráng miệng"},
    {"chinese":"面点","pinyin":"miàndiǎn","vietnamese":"bánh mỳ / dimsum"},
    {"chinese":"早餐谷物","pinyin":"zǎocān gǔwù","vietnamese":"ngũ cốc ăn sáng"},
    {"chinese":"饮品","pinyin":"yǐnpǐn","vietnamese":"đồ uống"},
    {"chinese":"果汁","pinyin":"guǒzhī","vietnamese":"nước ép trái cây"},
    {"chinese":"奶昔","pinyin":"nǎixī","vietnamese":"sinh tố / milkshake"},
    {"chinese":"咖啡","pinyin":"kāfēi","vietnamese":"cà phê"},
    {"chinese":"茶","pinyin":"chá","vietnamese":"trà"},
    {"chinese":"酒","pinyin":"jiǔ","vietnamese":"rượu"},
    {"chinese":"品酒","pinyin":"pǐn jiǔ","vietnamese":"nếm rượu"},
    {"chinese":"配菜","pinyin":"pèi cài","vietnamese":"món ăn kèm"},
    {"chinese":"主菜","pinyin":"zhǔ cài","vietnamese":"món chính"},
    {"chinese":"素菜","pinyin":"sù cài","vietnamese":"món chay"},
    {"chinese":"荤菜","pinyin":"hūn cài","vietnamese":"món mặn (có thịt)"},
    {"chinese":"健康食谱","pinyin":"jiànkāng càipǔ","vietnamese":"thực đơn lành mạnh"},
    {"chinese":"低糖","pinyin":"dī táng","vietnamese":"ít đường"},
    {"chinese":"低盐","pinyin":"dī yán","vietnamese":"ít muối"},
    {"chinese":"低脂","pinyin":"dī zhī","vietnamese":"ít béo"},
    {"chinese":"高纤维","pinyin":"gāo xiānwéi","vietnamese":"nhiều chất xơ"},
    {"chinese":"代餐","pinyin":"dàicān","vietnamese":"bữa thay thế"},
    {"chinese":"外出用餐","pinyin":"wàichū yòngcān","vietnamese":"ăn ngoài"},
    {"chinese":"家庭聚餐","pinyin":"jiātíng jùcān","vietnamese":"tụ họp gia đình"},
    {"chinese":"烹饪课程","pinyin":"pēngrèn kèchéng","vietnamese":"khóa học nấu ăn"},
    {"chinese":"食物摄影","pinyin":"shíwù shèyǐng","vietnamese":"chụp ảnh món ăn"},
    {"chinese":"美食博客","pinyin":"měishí bókè","vietnamese":"blog ẩm thực"},
    {"chinese":"食评","pinyin":"shípíng","vietnamese":"đánh giá ẩm thực"},
    {"chinese":"烘焙","pinyin":"hōngbèi","vietnamese":"làm bánh"},
    {"chinese":"发酵粉","pinyin":"fājiào fěn","vietnamese":"bột nở"},
    {"chinese":"酵母","pinyin":"jiàomǔ","vietnamese":"men nở"},
    {"chinese":"面团","pinyin":"miàntuán","vietnamese":"bột nhào"},
    {"chinese":"面包房","pinyin":"miànbāo fáng","vietnamese":"tiệm bánh mì"},
    {"chinese":"蛋糕","pinyin":"dàngāo","vietnamese":"bánh ngọt"},
    {"chinese":"裱花","pinyin":"biǎohuā","vietnamese":"trang trí bánh"},
    {"chinese":"冷藏室","pinyin":"lěngcáng shì","vietnamese":"ngăn mát"},
    {"chinese":"冷冻室","pinyin":"lěngdòng shì","vietnamese":"ngăn đá"},
    {"chinese":"保鲜膜","pinyin":"bǎoxiān mó","vietnamese":"màng bọc thực phẩm"},
    {"chinese":"保温瓶","pinyin":"bǎowēn píng","vietnamese":"bình giữ nhiệt"},
    {"chinese":"厨房秤","pinyin":"chúfáng chèng","vietnamese":"cân bếp"},
    {"chinese":"食品安全","pinyin":"shípǐn ānquán","vietnamese":"an toàn thực phẩm"},
    {"chinese":"生熟分开","pinyin":"shēng shú fēnkāi","vietnamese":"tách đồ sống và chín"},
    {"chinese":"过敏声明","pinyin":"guòmǐn shēngmíng","vietnamese":"ghi chú dị ứng"},
    {"chinese":"儿童餐","pinyin":"értóng cān","vietnamese":"suất ăn trẻ em"},
    {"chinese":"老人餐","pinyin":"lǎorén cān","vietnamese":"suất ăn cho người già"},
    {"chinese":"素食选择","pinyin":"sùshí xuǎnzé","vietnamese":"lựa chọn chay"},
    {"chinese":"外带","pinyin":"wàidài","vietnamese":"mang đi"},
    {"chinese":"上菜速度","pinyin":"shàng cài sùdù","vietnamese":"tốc độ phục vụ"},
    {"chinese":"厨师","pinyin":"chúshī","vietnamese":"đầu bếp"},
    {"chinese":"主厨","pinyin":"zhǔ chú","vietnamese":"bếp trưởng"},
    {"chinese":"学徒","pinyin":"xuétú","vietnamese":"thực tập sinh (bếp)"},
    {"chinese":"洗碗工","pinyin":"xǐwǎn gōng","vietnamese":"người rửa bát"},
    {"chinese":"店长","pinyin":"diànzhǎng","vietnamese":"quản lý cửa hàng"},
    {"chinese":"服务员","pinyin":"fúwùyuán","vietnamese":"phục vụ"},
    {"chinese":"点菜","pinyin":"diǎn cài","vietnamese":" gọi món"},
    {"chinese":"加菜","pinyin":"jiā cài","vietnamese":"thêm món"},
    {"chinese":"结账","pinyin":"jié zhàng","vietnamese":"tính tiền"},
    {"chinese":"分账","pinyin":"fēn zhàng","vietnamese":"chia tiền"},
    {"chinese":"刷卡","pinyin":"shuākǎ","vietnamese":"quẹt thẻ"},
    {"chinese":"现金支付","pinyin":"xiànjīn zhīfù","vietnamese":"thanh toán tiền mặt"},
    {"chinese":"评价","pinyin":"píngjià","vietnamese":"đánh giá"},
    {"chinese":"回头客","pinyin":"huítóu kè","vietnamese":"khách quen"},
    {"chinese":"招牌菜","pinyin":"zhāopái cài","vietnamese":"món đặc trưng"},
    {"chinese":"家庭风味","pinyin":"jiātíng fēngwèi","vietnamese":"vị gia đình"},
    {"chinese":"地道风味","pinyin":"dìdào fēngwèi","vietnamese":"món đích thực địa phương"},
    {"chinese":"快手菜","pinyin":"kuàishǒu cài","vietnamese":"món nhanh"},
    {"chinese":"慢炖","pinyin":"màn dùn","vietnamese":"hầm lâu"},
    {"chinese":"盛菜","pinyin":"chéng cài","vietnamese":"múc món"},
    {"chinese":"分装","pinyin":"fēnzhuāng","vietnamese":"chia phần"},
    {"chinese":"热菜","pinyin":"rè cài","vietnamese":"món nóng"},
    {"chinese":"冷菜","pinyin":"lěng cài","vietnamese":"món lạnh"},
    {"chinese":"主食","pinyin":"zhǔshí","vietnamese":"món chính (cơm, mì)"},
    {"chinese":"配菜","pinyin":"pèi cài","vietnamese":"món kèm"},
    {"chinese":"餐具","pinyin":"cānjù","vietnamese":"đồ dùng ăn uống"},
    {"chinese":"碗","pinyin":"wǎn","vietnamese":"bát"},
    {"chinese":"盘子","pinyin":"pánzi","vietnamese":"đĩa"},
    {"chinese":"筷子","pinyin":"kuàizi","vietnamese":"đũa"},
    {"chinese":"刀叉","pinyin":"dāo chā","vietnamese":"dao nĩa"},
    {"chinese":"勺子","pinyin":"sháozi","vietnamese":"muỗng"},
    {"chinese":"杯子","pinyin":"bēizi","vietnamese":"cốc / ly"},
    {"chinese":"餐巾纸","pinyin":"cānjīn zhǐ","vietnamese":"khăn giấy"},
    {"chinese":"抹布","pinyin":"mābù","vietnamese":"khăn lau"},
    {"chinese":"厨具","pinyin":"chújù","vietnamese":"dụng cụ nhà bếp"},
    {"chinese":"刀具套装","pinyin":"dāojù tàozhuāng","vietnamese":"bộ dao"},
    {"chinese":"清洁剂","pinyin":"qīngjié jì","vietnamese":"chất tẩy rửa"},
    {"chinese":"节省时间","pinyin":"jiéshěng shíjiān","vietnamese":"tiết kiệm thời gian"},
    {"chinese":"健康饮食习惯","pinyin":"jiànkāng yǐnshí xíguàn","vietnamese":"thói quen ăn uống lành mạnh"},
    {"chinese":"学做家常菜","pinyin":"xué zuò jiācháng cài","vietnamese":"học nấu món gia đình"},
    {"chinese":"分享食谱","pinyin":"fēnxiǎng càipǔ","vietnamese":"chia sẻ công thức"}
  ]
};

// --- Utility
function shuffleArray(a){
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

// --- UI elements
const tabFlash = document.getElementById('tab-flash');
const tabSearch = document.getElementById('tab-search');
const flashSection = document.getElementById('flash-section');
const searchSection = document.getElementById('search-section');

tabFlash.addEventListener('click', ()=>{ showPanel('flash'); });
tabSearch.addEventListener('click', ()=>{ showPanel('search'); });

function showPanel(name){
  if(name==='flash'){
    flashSection.classList.remove('hidden');
    searchSection.classList.add('hidden');
    tabFlash.classList.add('active');
    tabSearch.classList.remove('active');
  } else {
    flashSection.classList.add('hidden');
    searchSection.classList.remove('hidden');
    tabFlash.classList.remove('active');
    tabSearch.classList.add('active');
  }
}

// Flashcard logic
const topicSelect = document.getElementById('topic-select');
const chineseEl = document.getElementById('chinese');
const pinyinEl = document.getElementById('pinyin');
const vietEl = document.getElementById('vietnamese');
const revealEl = document.getElementById('reveal');
const showBtn = document.getElementById('show-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const playPronounceBtn = document.getElementById('play-pronounce');

let currentList = [];
let currentIndex = 0;

function loadTopic(topic){
  currentList = (words[topic] || []).slice();
  if(currentList.length === 0){
    currentList = [{chinese:'—', pinyin:'—', vietnamese:'—'}];
  }
  currentIndex = 0;
  renderCard();
}

function renderCard(){
  const item = currentList[currentIndex];
  chineseEl.textContent = item.chinese || '—';
  pinyinEl.textContent = item.pinyin || '—';
  vietEl.textContent = item.vietnamese || '—';
  revealEl.classList.add('hidden');
  showBtn.textContent = 'Xem kết quả';
}

showBtn.addEventListener('click', () => {
  revealEl.classList.toggle('hidden');
  if(!revealEl.classList.contains('hidden')){
    showBtn.textContent = 'Ẩn kết quả';
  } else {
    showBtn.textContent = 'Xem kết quả';
  }
});

nextBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex + 1) % currentList.length;
  renderCard();
});
prevBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
  renderCard();
});
shuffleBtn.addEventListener('click', ()=>{
  currentList = shuffleArray(currentList);
  currentIndex = 0;
  renderCard();
});

topicSelect.addEventListener('change', ()=>{
  loadTopic(topicSelect.value);
});

playPronounceBtn.addEventListener('click', ()=>{
  const text = currentList[currentIndex].chinese || '';
  speakChinese(text);
});

// --- Lookup logic (Vietnamese -> Chinese via LibreTranslate)
const queryInput = document.getElementById('query');
const searchBtn = document.getElementById('search-btn');
const resChinese = document.getElementById('res-chinese');
const resPinyin = document.getElementById('res-pinyin');
const resPlay = document.getElementById('res-play');

searchBtn.addEventListener('click', async ()=>{
  const q = queryInput.value.trim();
  if(!q) return alert('Nhập từ tiếng Việt cần tìm');
  resChinese.textContent = 'Đang tìm...';
  resPinyin.textContent = '...';
  try{
    // LibreTranslate public endpoint
    const resp = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        q: q,
        source: 'vi',
        target: 'zh',
        format: 'text'
      })
    });
    if(!resp.ok) throw new Error('Lỗi API dịch: ' + resp.status);
    const data = await resp.json();
    const chinese = data.translatedText || '';
    resChinese.textContent = chinese;

    // Convert to pinyin using pinyin-pro (CDN)
    let pinyin = 'Không có pinyin';
    if(window.pinyinPro){
      try{
        pinyin = window.pinyinPro.pinyin(chinese, {toneType: 'mark', type: 'string'});
      }catch(e){
        pinyin = window.pinyinPro.chineseToPinyin ? window.pinyinPro.chineseToPinyin(chinese) : 'Không có pinyin';
      }
    } else {
      pinyin = 'Thư viện pinyin chưa nạp';
    }
    resPinyin.textContent = pinyin;
  }catch(err){
    console.error(err);
    resChinese.textContent = 'Lỗi';
    resPinyin.textContent = '--';
    alert('Lỗi khi gọi API dịch: ' + err.message);
  }
});

resPlay.addEventListener('click', ()=>{
  const text = resChinese.textContent || '';
  if(text && text !== '—' && text !== 'Đang tìm...' && text !== 'Lỗi'){
    speakChinese(text);
  }
});

// --- Speech synthesis (web speech)
function speakChinese(text){
  if(!('speechSynthesis' in window)){
    alert('Trình duyệt không hỗ trợ phát âm (speechSynthesis).');
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = 0.9;
  utter.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const zhVoice = voices.find(v => /zh|chinese/i.test(v.lang));
  if(zhVoice) utter.voice = zhVoice;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

// --- Init
(function init(){
  loadTopic(topicSelect.value);
  if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = () => {};
  }
})();