import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMachines } from '../store/machineSlice'
import MachineCard from './MachineCard'
import MachineDetail from './MachineDetail'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(state => state.machines)

    const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    dispatch(fetchMachines())
  }, [dispatch])

  if (loading) return <p className="message">Loading...</p>
     if (error) return <p className="message error">{error}</p>

  const filtered = items.filter(machine =>
    machine.name.toLowerCase().includes(search.toLowerCase()) &&
       (status === 'all' || machine.status === status)
  )

  const selected = items.find(machine => machine.id === selectedId)

  return (
    <div className="dashboard">
      <h1>Machine Dashboard</h1>

      <div className="filters">
        <input type="text" placeholder="Search by name" value={search} onChange={event => setSearch(event.target.value)} />

            <select value={status} onChange={event => setStatus(event.target.value)}>
          <option value="all">All</option>
          <option value="running">Running</option>
             <option value="idle">Idle</option>
          <option value="fault">Fault</option>
        </select>
      </div>

      <div className="content">
        <div className="cards">
          {filtered.length === 0 && <p>No machines found</p>}

    {filtered.map(machine => (
            <MachineCard key={machine.id} machine={machine} onSelect={setSelectedId} />
          ))}
        </div>

{selected && <MachineDetail machine={selected} onClose={() => setSelectedId(null)} />}
      </div>
    </div>
  )
}

export default Dashboard
