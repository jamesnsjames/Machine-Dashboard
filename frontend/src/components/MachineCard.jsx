import StatusBadge from './StatusBadge'

const MachineCard = props => {
  const machine = props.machine

  return (
    <div className={'card ' + machine.status} onClick={() => props.onSelect(machine.id)}>
      <h3>{machine.name}</h3>
      <StatusBadge status={machine.status} />
      <p>Temperature: {machine.temperature} °C</p>
      <p>Vibration: {machine.vibration}</p>
    </div>
  )
}

export default MachineCard
