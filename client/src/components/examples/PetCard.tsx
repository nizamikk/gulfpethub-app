import PetCard from '../PetCard'
import goldenImage from "@assets/generated_images/Pet_listing_golden_retriever_e9aeb107.png"
import persianImage from "@assets/generated_images/Pet_listing_Persian_cat_3b671091.png"
import britishImage from "@assets/generated_images/Pet_listing_British_Shorthair_f5eb8792.png"
import labradorImage from "@assets/generated_images/Pet_listing_Labrador_puppy_efead525.png"

export default function PetCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <PetCard
        name="Max"
        breed="Golden Retriever"
        age="3 months"
        price="2,500 AED"
        city="Dubai"
        country="UAE"
        image={goldenImage}
        whatsapp="971501234567"
      />
      <PetCard
        name="Luna"
        breed="Persian Cat"
        age="2 months"
        price="1,800 AED"
        city="Abu Dhabi"
        country="UAE"
        image={persianImage}
        whatsapp="971501234568"
      />
      <PetCard
        name="Bella"
        breed="British Shorthair"
        age="2 months"
        price="2,200 AED"
        city="Doha"
        country="Qatar"
        image={britishImage}
        whatsapp="97455123456"
      />
      <PetCard
        name="Charlie"
        breed="Labrador Retriever"
        age="4 months"
        price="2,800 AED"
        city="Riyadh"
        country="Saudi Arabia"
        image={labradorImage}
        whatsapp="966501234567"
      />
    </div>
  )
}
