import { MendedGraph } from '../quartz/components/MendedGraph'
import { useStore } from '../quartz/store'

export default {
  title: 'Components/Graph',
  component: MendedGraph,
  parameters: {
    layout: 'centered',
  },
}

const mockProps = {
  cfg: {
    locale: 'en-US',
  },
  displayClass: undefined,
  // ... other mock props
} as any

export const Default = () => {
  return (
    <div style={{ width: '400px' }}>
      <MendedGraph {...mockProps} />
    </div>
  )
}

export const GlobalActive = () => {
  // We can't easily set zustand state from outside here without a wrapper, 
  // but we can show how it looks when active if we had a decorator.
  const { setGraphOpen } = useStore.getState()
  setGraphOpen(true)
  
  return (
    <div style={{ width: '400px' }}>
      <MendedGraph {...mockProps} />
    </div>
  )
}
