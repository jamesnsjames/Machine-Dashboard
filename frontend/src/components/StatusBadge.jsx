const StatusBadge = props => {
  return <span className={'badge ' + props.status}>{props.status}</span>
}

export default StatusBadge
