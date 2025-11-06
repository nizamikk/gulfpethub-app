import BusinessCard from '../BusinessCard'
import petShopImage from "@assets/generated_images/Pet_shop_business_listing_c2d10789.png"
import clinicImage from "@assets/generated_images/Veterinary_clinic_business_listing_41e51666.png"

export default function BusinessCardExample() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <BusinessCard
        name="Paws & Claws Pet Shop"
        city="Dubai"
        country="UAE"
        category="Pet Shop"
        services={['Pet Food', 'Accessories', 'Toys', 'Grooming Supplies']}
        whatsapp="971501234567"
        phone="+971 4 123 4567"
        email="info@pawsandclaws.ae"
        rating={4.8}
        reviewCount={124}
        image={petShopImage}
      />
      <BusinessCard
        name="Gulf Veterinary Clinic"
        city="Muscat"
        country="Oman"
        category="Veterinary"
        services={['Surgery', 'Vaccinations', 'Check-ups', 'Emergency Care', 'Dental']}
        whatsapp="96891234567"
        phone="+968 9123 4567"
        email="contact@gulfvet.om"
        rating={4.9}
        reviewCount={89}
        image={clinicImage}
      />
    </div>
  )
}
