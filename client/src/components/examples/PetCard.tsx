import PetCard from '../PetCard'
import goldenImage from "@assets/generated_images/Pet_listing_golden_retriever_e9aeb107.png"
import persianImage from "@assets/generated_images/Pet_listing_Persian_cat_3b671091.png"
import labradorImage from "@assets/generated_images/Pet_listing_Labrador_puppy_efead525.png"

export default function PetCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <PetCard
        name="Luna"
        breed="Persian Cat"
        price="150 OMR"
        city="Muscat"
        image={persianImage}
        type="sale"
      />
      <PetCard
        name="Max"
        breed="Golden Retriever"
        price="Free"
        city="Salalah"
        image={goldenImage}
        type="adoption"
      />
      <PetCard
        name="Coco"
        breed="African Grey Parrot"
        price="800 OMR"
        city="Muscat"
        image={persianImage}
        type="sale"
      />
      <PetCard
        name="Bella"
        breed="Holland Lop Rabbit"
        price="50 OMR"
        city="Sohar"
        image={labradorImage}
        type="sale"
      />
    </div>
  )
}
