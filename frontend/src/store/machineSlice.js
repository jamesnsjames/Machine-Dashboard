import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'

const API='http://localhost:5000/api/machines'

export const fetchMachines=createAsyncThunk('machines/fetch',async()=>{
    const response= await fetch(API)

    if(!response.ok){
        throw new Error('Could not load machines')
    }
    return await response.json()
})

export const acknowledgeFault=createAsyncThunk('machines/acknowledge',async(id)=>{
    const response= await fetch(API+'/'+id+'/status',{
        method:'PATCH',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({status:'idle'})
    })

    const data= await response.json()

    if(!response.ok){
        throw new Error(data.message)
    }
    return data.result
})

const machineSlice=createSlice({
    name:'machines',
    initialState:{
        items:[],
        loading:false,
        error:null,
        updateError:null
    },
    reducers:{},
    extraReducers:builder=>{
        builder.addCase(fetchMachines.pending,state=>{
            state.loading=true
            state.error=null
        })
        .addCase(fetchMachines.fulfilled,(state,action)=>{
            state.loading=false
            state.items=action.payload
        })
        .addCase(fetchMachines.rejected,(state,action)=>{
            state.loading=false
            state.error=action.error.message
        })
        .addCase(acknowledgeFault.pending,state=>{
            state.updateError=null
        })
        .addCase(acknowledgeFault.fulfilled,(state,action)=>{
            state.items=state.items.map(machine=>machine.id===action.payload.id ? action.payload : machine)
        })
        .addCase(acknowledgeFault.rejected,(state,action)=>{
            state.updateError=action.error.message
        })
    }
})

export default machineSlice.reducer
