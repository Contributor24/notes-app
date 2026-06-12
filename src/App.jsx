import React from 'react'

const App = () => {
  const [title, setTitle] = React.useState('')
  const [description, setDescription] = React.useState('')
  const [notes, setNotes] = React.useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('Title:', title)
    console.log('Description:', description)

    setNotes([...notes, { title, description }])

    setTitle('')
    setDescription('')
  }

  const deleteNote = (idx) => {
    // setNotes(notes.filter((_, i) => i !== idx))
    const newNotes = [...notes]
    newNotes.splice(idx, 1)
    setNotes(newNotes)
  }

  return (
    <div className='flex bg-black p-4 h-screen'>
      <div className="w-1/2 p-4 text-white flex flex-col gap-4 border-r-4 border-white">
        <h1 className='text-2xl font-bold text-center'>Add Note</h1>
        <form onSubmit={(e) => submitHandler(e)} className='flex flex-col gap-4'>
          <input
            type='text'
            placeholder='Title'
            className='h-16 w-full border-2 border-white rounded-md px-4'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder='Description'
            className='h-52 w-full border-2 border-white rounded-md p-4'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button
            type='submit'
            className='p-2 w-full rounded-md bg-white text-black active:scale-95'
          >
            Submit
          </button>
        </form>
        <div className='flex justify-evenly mt-8'>
          <img
            src='https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png'
            alt='logo'
            className='h-52 object-contain'
          />
          <img
            src='https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png'
            alt='logo'
            className='h-52 object-contain -scale-x-100'
          />
        </div>
        <h1 className='text-lg font-semibold text-center mt-4'>
          Thank you for using our note-taking app!
        </h1>
      </div>
      <div className="w-1/2 p-4 flex flex-col gap-4">
        <h1 className='text-2xl font-bold text-center text-white'>Recent Notes</h1>
        <div className='p-4 flex flex-wrap gap-6 h-full overflow-y-auto'>
          {notes.map((note, index) => (
            <div key={index} className='flex flex-col justify-between items-start h-52 w-40 px-4 py-3 bg-[url("https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg")] bg-cover zoom-125 rounded-2xl'>
              <div>
                <h2 className='text-lg font-bold mt-2'>{note.title}</h2>
                <p className='text-sm text-gray-700'>{note.description}</p>
              </div>
              <button className='w-full cursor-pointer py-1 text-xs bg-red-500 text-white rounded-md mt-2 hover:bg-red-700 transition-colors duration-300'
                onClick={() => deleteNote(index)}>
                delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App