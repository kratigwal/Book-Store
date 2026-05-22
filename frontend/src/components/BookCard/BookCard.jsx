
// import React from 'react';
// import { GrLanguage } from 'react-icons/gr';
// import { Link } from 'react-router-dom';
// import axios from 'axios';

// const BookCard = ({ data, favourite, onRemove }) => {
//   const handleRemoveBook = async () => {
//     try {
//       const headers = {
//         id: localStorage.getItem('id'),
//         authorization: `Bearer ${localStorage.getItem('token')}`,
//         bookid: data._id,
//       };

//       const res = await axios.put(
//         'https://book-store-backend-2m9y.onrender.com/api/v1/remove-book-from-favourite',
//         {},
//         { headers }
//       );

//       alert(res.data.message);

//       // ✅ Notify parent to remove from UI
//       if (onRemove) {
//         onRemove(data._id);
//       }
//     } catch (err) {
//       console.log('Remove Error:', err);
//       alert('Failed to remove from favourites');
//     }
//   };

//   if (!data) return null;

//   return (
//     <div className="bg-zinc-800 rounded p-4 flex flex-col">
//       <Link to={`/view-book-details/${data._id}`}>
//         <div className="bg-zinc-800 rounded p-4 flex flex-col">
//           <div className="bg-zinc-900 rounded flex items-center justify-center">
//             <img src={data.url} alt="/" className="h-[25vh]" />
//           </div>
//           <h2 className="mt-4 text-xl text-white font-semibold">{data.title}</h2>
//           <p className="mt-2 text-zinc-400 font-semibold">by {data.author}</p>
//           <p>
//             <GrLanguage className="me-3" /> {data.language}
//           </p>
//           <p className="mt-2 text-zinc-200 font-semibold">₹{data.price}</p>
//         </div>
//       </Link>
//       {favourite && (
//         <button
//           className="bg-yellow-50 px-4 py-2 rounded border border-yellow-500 text-yellow-500 mt-4"
//           onClick={handleRemoveBook}
//         >
//           Remove from favourite
//         </button>
//       )}
//     </div>
//   );
// };

// export default BookCard;


import React from "react";
import { GrLanguage } from "react-icons/gr";
import { Link } from "react-router-dom";
import axios from "axios";

const BookCard = ({ data, favourite, onRemove }) => {
  const handleRemoveBook = async () => {
    try {
      const headers = {
        id: localStorage.getItem("id"),
        authorization: `Bearer ${localStorage.getItem("token")}`,
        bookid: data._id,
      };

      const res = await axios.put(
        "https://book-store-backend-2m9y.onrender.com/api/v1/remove-book-from-favourite",
        {},
        { headers }
      );

      alert(res.data.message);

      if (onRemove) {
        onRemove(data._id);
      }
    } catch (err) {
      console.log("Remove Error:", err);
      alert("Failed to remove from favourites");
    }
  };

  if (!data) return null;

  return (
    <div className="bg-zinc-800 rounded-lg p-4 flex flex-col h-full shadow-lg hover:scale-105 transition-all duration-300">
      <Link to={`/view-book-details/${data._id}`} className="flex flex-col h-full">
        
        {/* Book Image */}
        <div className="bg-zinc-900 rounded-lg h-64 flex items-center justify-center overflow-hidden">
          <img
            src={data.url}
            alt={data.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Book Details */}
        <div className="flex flex-col flex-grow">
          <h2 className="mt-4 text-xl text-white font-semibold line-clamp-2 min-h-[60px]">
            {data.title}
          </h2>

          <p className="mt-2 text-zinc-400 font-semibold">
            by {data.author}
          </p>

          <div className="mt-2 flex items-center gap-2 text-zinc-300">
            <GrLanguage />
            <span>{data.language}</span>
          </div>

          <p className="mt-3 text-zinc-100 text-lg font-bold">
            ₹{data.price}
          </p>
        </div>
      </Link>

      {/* Favourite Button */}
      {favourite && (
        <button
          className="bg-yellow-50 px-4 py-2 rounded border border-yellow-500 text-yellow-600 mt-4 hover:bg-yellow-100 transition-all"
          onClick={handleRemoveBook}
        >
          Remove from Favourite
        </button>
      )}
    </div>
  );
};

export default BookCard;