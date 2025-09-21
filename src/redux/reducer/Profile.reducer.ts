const user = [
    {
        id: "1",
        name: "Nguyễn Văn Nam",
        gender: "Nam",
        dateOfBirth: "20/03/2023",
        address: "Thanh Xuân, Hà Nội"
    },
    {
        id: "2",
        name: "Trần Thị B",
        gender: "Nữ",
        dateOfBirth: "20/03/2023",
        address: "Cầu Giấy, Hà Nội"
    }
]

const profileReducer = (state = user) => {
    return state;
}

export default profileReducer;