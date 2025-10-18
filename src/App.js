import { useState } from 'react';
import { data } from './data';
import './App.css';

function App() {
  const [list, setList] = useState(data);
  const [showText, setShowText] = useState(false);

  const removeItem = (id) => {
      let newList = list.filter((listItem) => listItem.id !== id);
      setList(newList);
  }

  const showTextClicked = (item) => {
      item.showMore = !item.showMore
      setShowText(!showText)
  }


  return (
    <div>
      <div className='container'>
        <h1>NYC TOP {list.length} HOTELS</h1>
      </div>
      <div>
        {list.map((item => {
          const {id, hotelName, description, image, source, showMore} = item;
            return (
              <div key={id}> 

                <div className='container'>
                    <h2>{id} - {hotelName}</h2>
                  </div>

                <div className='container'>
                  <p>{showMore ? description : description.substring(0, 240) + "..."} 
                    <button onClick={() => showTextClicked(item)}>{showMore ? "Show less" : "Show more"}</button></p>
                </div>
                
                <div className='container'>
                  <img src={image} alt='hotel in NYC' width="400px"/>
                </div>

                <div className='container'>
                  <p>Source: {source}</p>
                </div>

                <div className='container'>
                  <button className='btn' onClick={() => removeItem(id)}>Remove</button>
                </div>

              </div>
            )
        }))}
      </div>

      <div className='container'>
        <button className='btn' onClick={() => setList([])}>Remove All</button>
      </div>
     
    </div>
  );
}

export default App;
