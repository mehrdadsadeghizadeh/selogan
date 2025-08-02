import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "./Index.css";

export default function Index() {
  const data = [
    {
      name: " تعداد کمپین ها ",
      count: 40,
      amt: 2400,
    },
    {
      name: " تعداد کل کاربران ",
      count: 200,
      amt: 2210,
    },
    {
      name: " تعداد کاربران حقیقی ",
      count: 90,
      amt: 2290,
    },
    {
      name: " تعداد کاربران حقوقی ",
      count: 110,
      amt: 2000,
    },
    {
      name: " تعداد مقاله ها ",
      count: 15,
      amt: 2181,
    },
  ];
  return (
    <div className="Index">
      <div className="Index__recharts" dir="ltr">
        <ResponsiveContainer width="100%" height="100%" aspect={3} className={"Index__recharts___"}>
          <BarChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" stackId="a" fill="#5c77e2ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="Index__users">
        <div className="Index__users___title">
          <span> لیست افراد اخیرا ثبت نام شده </span>
        </div>
        <div className="Index__users___TableTimes___items">
          <tr className="Index__users___TableTimes___items___title">
            <td> شناسه آیدی</td>
            <td>نام و نام خانوادگی</td>
            <td>تلفن</td>
            <td>ایمیل</td>
          </tr>
          <tr>
            <th> 600kewifiej393i9f </th>
            <th> علی حیدری </th>
            <th> 0937874324 </th>
            <th> ali@gmail.com </th>
          </tr>
          <tr>
            <th> 600kewifiej393i9f </th>
            <th> علی حیدری </th>
            <th> 0937874324 </th>
            <th> ali@gmail.com </th>
          </tr>{" "}
          <tr>
            <th> 600kewifiej393i9f </th>
            <th> علی حیدری </th>
            <th> 0937874324 </th>
            <th> ali@gmail.com </th>
          </tr>
        </div>
      </div>
    </div>
  );
}
