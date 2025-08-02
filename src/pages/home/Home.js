import React from 'react'
import Header from '../../components/header/Header'
import BrandCompanies from '../../components/brandCompanies/BrandCompanies'
import SmartCalculator from '../../components/smartCalculator/SmartCalculator'
import Category from '../../components/Category/Category'
import SolarEnergy from '../../components/SolarEnergy/SolarEnergy'
import SalesCampaign from '../../components/SalesCampaign/SalesCampaign'
import SuccessfulExperiences from '../../components/SuccessfulExperiences/SuccessfulExperiences'
import UserQuestions from '../../components/UserQuestions/UserQuestions'
import OrderRegistration from '../../components/OrderRegistration/OrderRegistration'

export default function Home() {
  return (
    <>
    <Header />
    <BrandCompanies />
    <SmartCalculator />
    <Category />
    <SolarEnergy />
    <SalesCampaign />
    <SuccessfulExperiences />
    <UserQuestions />
    <OrderRegistration />
    </>
  )
}
