export const transValidation = {
    email_incorrect: "Invalid email",
    gender_incorrect: "Invalid gender",
    password_incorrect: "Password must have at least 6 characters",
    password_confirmation_incorrect: "The confirm password is not correct",
};

export const transMailBookingNew = {
    subject: "Thông báo qua email về tiến độ đặt lịch tại Booking Care",
    template: (data) => {
        return `<h3>Cảm ơn bạn đã đặt lịch hẹn tại hệ thống Booking Care</h3>
        <h4>Thông tin đặt lịch hẹn:</h4>
        <div>Tên bác sĩ: ${data.doctor} </div>
        <div>Thời gian: ${data.time}</div>
        <div>Ngày: ${data.date}</div>
        <div>Trạng thái: <b> Chưa giải quyết - Một cuộc hẹn mới đang chờ xác nhận</b></div>
        <h4>Hệ thống Doctors Care sẽ tự động gửi thông báo qua email khi cuộc hẹn đã được xác nhận hoàn tất. Cảm ơn bạn!</h4>`;
    },
};

export const transMailBookingFailed = {
    subject: "Thông báo qua email về tiến độ đặt lịch tại Booking Care",
    template: (data) => {
        return `<h3>Cảm ơn bạn đã đặt lịch hẹn tại hệ thống Booking Care</h3>
        <h4>Thông tin đặt lịch hẹn:</h4>
        <div>Tên bác sỹ: ${data.doctor} </div>
        <div>Thời gian: ${data.time}</div>
        <div>Ngày: ${data.date}</div>
        <div>Trạng thái: <b>Huỷ - ${data.reason}</b></div>
        <h4>Nếu bạn thấy có lỗi trong email này, vui lòng liên hệ với nhân viên hỗ trợ: <b> 911 911 </b>. Xin cảm ơn !</h4>`;
    },
};

export const transMailBookingSuccess = {
    subject: "Thông báo qua email về tiến độ đặt lịch tại Booking Care",
    template: (data) => {
        return `<h3>Cảm ơn bạn đã đặt lịch hẹn tại hệ thống Booking Care </h3>
        <h4>Thông tin đặt lịch hẹn:</h4>
        <div>Tên bác sỹ: ${data.doctor} </div>
        <div>Thời gian: ${data.time}</div>
        <div>Ngày: ${data.date}</div>
        <div>Trạng thái: <b>Thành công!</b></div>
        <h4>Xin cảm ơn !</h4>`;
    },
};

export const transMailRemedy= {
    subject: "Email gửi hóa đơn y tế từ bác sĩ",
    template: (data) => {
        return `<h3>Cảm ơn bạn đã tin tưởng đặt lịch khám bệnh tại hệ thống Booking Care.</h3>
        Sau khi bạn đã đến phòng khám bác sĩ <b> ${data.doctor} </b>, bạn có thể xem lại thông tin thanh toán trong tệp đính kèm email này. </h4>
        <br>
        <div>Trong trường hợp không nhận được tệp đính kèm hoặc không giải nén được, vui lòng liên hệ với nhân viên hỗ trợ<b>911 911</b></div>
        <h4>Cảm ơn !</h4>`;
    },
};
