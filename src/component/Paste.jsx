import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Paste = () => {
  const pastes = useSelector((state)=>state.paste.pastes);
  console.log(pastes);
  const dispatch =useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = pastes.filter(
    (paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDel(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  function handleShare(paste) {
  const shareUrl = `${window.location.origin}/paste/${paste?._id}`;
  if (navigator.share) {
    navigator.share({
      // title: paste.title,
      text: paste.content.slice(0, 100) + "Check this out!!!",
      url: shareUrl,
    })
    .then(() => toast.success("Shared successfully!"))
    .catch(() => toast.error("Share cancelled"));
  } else {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard!");
  }
}

  

  return (
    <div>
      <input className='p-2 rounded-2xl min-w-[600px] mt-5'
        type="search" placeholder='Search'
        value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}
      />
        <div className='flex flex-col gap-5'>
          {
            filteredData.length >0 && filteredData.map((paste)=>
              {
                return(
                  <div className='border '>
                    <div className="font-bold text-2xl">
                      {paste.title}
                    </div>
                    <div>
                      {paste.content}
                    </div>
                    <div className='flex flex-row place-content-evenly ba'>
                      <button>
                        <Link to={`/?pasteId=${paste?._id}`} > Edit</Link>
                        
                      </button>
                      <button>
                        <Link to={`/paste/${paste?._id}`}>View</Link>
                        
                      </button>
                      <button onClick = {()=>handleDel(paste?._id)}>
                        Delete
                      </button>
                      <button onClick = {()=> {navigator.clipboard.writeText(paste?.content), toast.success("Copied to clipboard")}}>
                        Copy
                      </button>
                      <button onClick={() => handleShare(paste)}>
                        Share
                      </button>
                    </div>
                    <div>
                      {paste.createdAt}
                    </div>
                  </div>

                )
              }
            )

          }
        </div>
    </div>
  )
}

export default Paste
