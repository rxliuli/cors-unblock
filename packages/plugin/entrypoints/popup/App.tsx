import { Confirm } from './Confirm'
import { Home } from './Home'
import { useRouter } from '../../lib/router'
import { onMount } from 'solid-js'
import { popupStore } from '@/lib/store'

export function App() {
  const router = useRouter()
  onMount(async () => {
    const requestHosts = await popupStore.getParams()
    if (requestHosts) {
      router.push('/confirm')
    } else {
      router.push('/')
    }
  })

  return (
    <div class="w-96 max-w-full p-4 bg-white dark:bg-gray-800">
      {router.path() === '/' ? <Home /> : <Confirm />}
    </div>
  )
}
