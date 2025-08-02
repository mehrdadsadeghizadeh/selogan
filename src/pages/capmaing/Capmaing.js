import React from "react";
import "./Capmaing.css";
import SalesCampaignBox from "../../components/SalesCampaignBox/SalesCampaignBox";

export default function Capmaing() {
  return (
    <div className="Capmaing container">
      <div className="Capmaing__title">
        <span>لیست همه کمپین ها</span>
      </div>
      <div className="Capmaing__filtering">
        <div className="Capmaing__filtering___title">فیلتربراساس </div>
        <div className="Capmaing__filtering___items">
          <span>استان</span>
          <span>نوع مصرف</span>
          <span>درصد تخفیف</span>
          <span>ظرفیت باقی مانده</span>
        </div>
      </div>
      <div className="Capmaing__boxs">
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
        <SalesCampaignBox />
      </div>
    </div>
  );
}
