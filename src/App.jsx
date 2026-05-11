import axios from "axios";
import { useState, useEffect } from "react";
import Card from "./components/Card";
const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );
    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-300 font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  text-xs">Loading...</h3>
  );
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div 
     className="bg-black text-white overflow-auto p-4 h-screen">
      <div 
       className="flex flex-wrap p-3 gap-4">{printUserData}</div>
      <div className=" flex justify-center items-center gap-3 p-4">
        <button 
         className="bg-amber-400 text-sm text-black cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
         onClick={()=> {
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }
          }}
          >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button 
         className="bg-amber-400 text-sm text-black cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
         onClick={()=> {
            setIndex(index+1)
            setUserData([])
          }}
          >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
