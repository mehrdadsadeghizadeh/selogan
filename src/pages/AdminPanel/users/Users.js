import React from "react";
import "./Users.css";
import swal from "sweetalert";

export default function Users() {
  const deleteUsers = () => {
    swal({
      title: "آیا از حذف مطمعنی؟",
      icon: "warning",
      buttons: ["نه", "آره"],
    });
  };
  const changeRole = () => {
    swal({
      title: "لطفا نقش جدید را وارد نمایید:",
      content: "input",
    })
  };

  const updateUser = () => {
     swal({
      title: "دلیل ویرایش را وارد کنید",
      content: "input",
    })
  }
   

  return (
    <div className="Users">
      <div className="Users__TableTimes">
        <div className="Users__TableTimes___title">
          <span> لیتست تمامی کاربران </span>
        </div>
        <div className="Users__TableTimes___items">
          <tr className="Users__TableTimes___items___title">
            <td className="Users__TableTimes___items___title___showSm">
              {" "}
              ردیف
            </td>
            <td> نام و نام خانوادگی </td>
            <td> تلفن </td>
            <td> اییمل </td>
            <td> نوع مصرف کننده </td>
            <td className="Users__TableTimes___items___title___showSm">
              {" "}
              حذف کاربر{" "}
            </td>
            <td className="Users__TableTimes___items___title___showSm">
              {" "}
              ویرایش اطلاعات{" "}
            </td>
            <td className="Users__TableTimes___items___title___showSm">
              {" "}
              تغیر نقش{" "}
            </td>
            <td className="Users__TableTimes___items___title___showLg">
              {" "}
              تغیرات{" "}
            </td>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن نیک بخش </th>
            <th> 09314359873 </th>
            <th> men@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن بخش </th>
            <th> 09314359873 </th>
            <th> mohsen@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن نیک بخش </th>
            <th> 09314359873 </th>
            <th> mohsen@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن نیک بخش </th>
            <th> 09314359873 </th>
            <th> mohsen@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن نیک بخش </th>
            <th> 09314359873 </th>
            <th> mohsen@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
          <tr className="Users__TableTimes___items___user">
            <th className="Users__TableTimes___item___user___showSm">1</th>
            <th> محسن نیک بخش </th>
            <th> 09314359873 </th>
            <th> mohsen@gmail.com </th>
            <th> حقیقی </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={deleteUsers}> حذف </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={updateUser} > ویرایش </button>{" "}
            </th>
            <th className="Users__TableTimes___item___user___showSm">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
            <th className="User__TableTimes___item__user___showLg">
              {" "}
              <button onClick={changeRole}> تغیر </button>{" "}
            </th>
          </tr>
        </div>
      </div>
    </div>
  );
}
