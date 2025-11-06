import CategoryCard from '../CategoryCard'
import { Store, Stethoscope, Scissors } from 'lucide-react'

export default function CategoryCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <CategoryCard icon={Store} title="Pet Shops" count={145} onClick={() => console.log('Pet Shops clicked')} />
      <CategoryCard icon={Stethoscope} title="Clinics" count={98} onClick={() => console.log('Clinics clicked')} />
      <CategoryCard icon={Scissors} title="Grooming" count={76} onClick={() => console.log('Grooming clicked')} />
    </div>
  )
}
