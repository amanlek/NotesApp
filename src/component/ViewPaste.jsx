import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {

  const {id} = useParams();
  const allPaste = useSelector((state) => state.paste.pastes);
  const paste = allPaste.filter((p)=> p._id === id)[0];

  return (
    <div>
     <div className='flex flex-row gap-7 place-content-between'>
      <input className='p-1 rounded-2xl mt-2 w-[67%] p-4' disabled
       type='text' value={paste.title}/>
       
      </div>
        <div className='mt-8'>
            <textarea className='rounded-2xl mt-4 w-[100%] p-4'
            value={paste.content}
            rows={20}
            disabled
            />
        </div>
    </div>
  )
}

export default ViewPaste
