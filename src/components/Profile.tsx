import React from "react"
import { useSelector } from "react-redux"

export default function Profile () {
    const profile = useSelector((state) => state.profile);
    return (
        <div>
            <h3>Thông tin cá nhân</h3>
            <p>id: {profile[0].id}</p>
            <p>Họ và tên: {profile[0].name}</p>
            <p>Giới tính: {profile[0].gender}</p>
            <p>Ngày sinh: {profile[0].dateOfBirth}</p>
            <p>Địa chỉ: {profile[0].address}</p>
        </div>
    )
}