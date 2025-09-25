import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { addToPaste, updateToPaste } from '../redux/pasteSlice';
import { useDispatch, useSelector } from 'react-redux';


const Home = () => {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [srchParams, setSrchParams] = useSearchParams('');
    const pasteId = srchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPaste = useSelector((state)=> state.paste.pastes);

   useEffect(()=>{
    const paste = allPaste.find((p) =>p._id === pasteId);
        if(paste){
            
            setTitle(paste.title);
            setValue(paste.content);
        }
        
    },[pasteId])
    
function createPaste(){
    const paste={
        title: title,
        content : value,
        _id : pasteId || Date.now().toString(36),
        createdAt: new Date().toISOString()
    }

    

    if(pasteId){
        //update
        dispatch(updateToPaste(paste));
    }else{
        //create
        dispatch(addToPaste(paste));
    }

    //after creation or updation
    setTitle('');
    setValue('');
    setSrchParams({});

}



  return (
    <div>
     <div className='flex flex-row gap-7 place-content-between'>
      <input className='p-1 rounded-2xl mt-2 w-[67%] p-4'
       type='text' placeholder='Enter title' value={title} onChange={(e)=>setTitle(e.target.value)}/>
       
       <button onClick={createPaste} className='p-2 rounded-2xl mt-2'>
        {
            pasteId ? "Update Paste" : "Create My Paste"
        }
       </button>

    </div>
        <div className='mt-8'>
            <textarea className='rounded-2xl mt-4 w-[100%] p-4'
            value={value}
            placeholder='enter content here'
            onChange={(e)=>setValue(e.target.value)}
            rows={20}
            />
        </div>
    </div>
  )
}

export default Home
