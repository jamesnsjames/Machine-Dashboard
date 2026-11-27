const express= require('express')
const machineController=require('./machineController')
const bodyParser=require('body-parser')
const cors=require('cors')




const app = express()

app.use(bodyParser.json())
app.use(cors())


app.get('/api/machines',machineController.getMachine)
app.get('/api/machines/:id',machineController.getMachineById)
app.patch('/api/machines/:id/status',machineController.updateMachineStatus)

app.listen(5000,()=>console.log('Server is running'))