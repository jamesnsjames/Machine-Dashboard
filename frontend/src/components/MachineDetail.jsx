import { useDispatch, useSelector } from 'react-redux'
 import { acknowledgeFault } from '../store/machineSlice'
  import StatusBadge from './StatusBadge'

const MachineDetail = props => {
  const dispatch = useDispatch()
     const updateError = useSelector(state => state.machines.updateError)
   const machine = props.machine

  return (
    <div className="overlay" onClick={props.onClose}>
           <div className="detail" onClick={event => event.stopPropagation()}>
           <button onClick={props.onClose}>Close</button>
        <h2>{machine.name}</h2>
      <p>ID: {machine.id}</p>
         <p>Status: <StatusBadge status={machine.status} /></p>
         <p>Temperature: {machine.temperature} °C</p>
        <p>Vibration: {machine.vibration}</p>
      <p>Last updated: {new Date(machine.lastUpdated).toLocaleString()}</p>

      {machine.status === 'fault' && (
           <button onClick={() => dispatch(acknowledgeFault(machine.id))}>Acknowledge Fault</button>
      )}

         {updateError && <p className="error">{updateError}</p>}
       </div>
    </div>
  )
}

export default MachineDetail
