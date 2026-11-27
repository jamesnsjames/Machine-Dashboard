

const machines= require('./machines.json')


const getMachine=(req,res,next)=>{


 res.json(machines)


}


const getMachineById=(req,res,next)=>{
    const machineId= req.params.id


    const result = machines.find(machine=>machine.id===machineId)

    if(!result){
      return res.status(404).json({message:'No machine of that id exists'})
    }
    
    return res.json(result)



}


const updateMachineStatus=(req,res,next)=>{
    
     let status

    if(req.body){
     status=req.body.status}
    else{
        return res.status(400).json({message:'invalid body'})
    }

    if( status !== 'running' && status !=='idle' && status !=='fault'){
        return res.status(400).json({message:'Invalid status'})

    }

     const machineId=req.params.id

     const result = machines.find(machine=>machine.id===machineId)
    
    if(!result){
      return res.status(404).json({message:'No machine of that id exists'})
    }

    result.status=status
    result.lastUpdated=new Date().toISOString()
     
   return res.json({message:'Status updated',result:result})
    
}

exports.getMachine=getMachine
exports.getMachineById=getMachineById
exports.updateMachineStatus=updateMachineStatus