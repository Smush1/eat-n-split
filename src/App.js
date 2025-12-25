import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function Button({children, onClick }){
  return  <button className="button" onClick={onClick}>{children}</button>
}

export default function App() {
  const [showAddFriend, setShowAddFriend] = useState(false)

  const [friends, setFriends] = useState(initialFriends)

  const [curFriend, setCurFriend] = useState(null);

  function handleShowAddFriend(){
    setShowAddFriend(!showAddFriend)
  }
  function handleCurFriend(friend){
 setCurFriend((selected)=> selected?.id === friend.id ? null : friend);
 setShowAddFriend(false)

  }


  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList 
        friends={friends} 
        onCurFriend={handleCurFriend}
        curFriend={curFriend } />

        { showAddFriend && 
        <FormAddFriend  
        onFriends = {setFriends} 
        friends={friends} 
        onShowAddFriend={setShowAddFriend} />}

        <Button onClick={handleShowAddFriend} showAddFriend={showAddFriend}>
          {showAddFriend ? 'Close' :'Add Friend'}
        </Button>
      </div>
        {curFriend && <FormSplitBill curFriend={curFriend.name} />}
    </div>
  );
}


function FriendsList({friends, onCurFriend, curFriend}){

  return <ul> {
    friends.map((friend) => 
    <Friend 
    key={friend.id} 
    friend={friend}  
    onCurFriend={onCurFriend}
    curFriend={curFriend } /> )
    }</ul>
}


function Friend({friend, onCurFriend, curFriend}){
  const isSelected = curFriend?.id === friend.id


  return (
    <li className={ isSelected ? 'selected': ''}>
      <img src={friend.image} alt={friend.name} />
      <h3>{ friend.name }</h3>
      { friend.balance < 0 && <p className="red"> You owe {friend.name} ${ Math.abs(friend.balance)}</p>}
      { friend.balance > 0 && <p className="green"> {friend.name} owe you {friend.balance} </p>}
      { friend.balance === 0 && <p> You and {friend.name} are even </p>}
      <Button onClick={()=>onCurFriend(friend)}>{isSelected ?'Close':'Select'}</Button>
    </li>

  )
}



function FormAddFriend({onFriends, friends, onShowAddFriend}){
  const [name, setName ] = useState('')
  const [image, setImageURL ] = useState('https://i.pravatar.cc/48')

  function handleSubmit(e){
    e.preventDefault();

    if(!name || !image ) return;

    const id = crypto.randomUUID();
    const newFriend = {name, image: `${image}?=${id}`, balance: 0, id: id }
    onFriends((friends) => [...friends, newFriend]);
    setName('');
    setImageURL('https://i.pravatar.cc/48')
    
    onShowAddFriend(false)
  }

  return (<>
<form className="form-add-friend" onSubmit={handleSubmit}>
    <label>🧑‍🤝‍🧑 Friend Name </label>
    <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}}/>

    <label>🖼️ Image URL </label>
    <input type="text" value={image} onChange={(e)=>{setImageURL(e.target.value)}}/>

     <Button >Add</Button>
  </form>
  </>
  )
}


function FormSplitBill({curFriend}){
  const [bill, setBill] = useState('');
  const [yourExpense, setYourExpense] = useState('');
  const [paidBy, setPaidBy ] = useState('you')

  const friendExpense =  bill? bill - yourExpense: ''

  return (
  <form className="form-split-bill">
    <h2>Split a bill with {curFriend}</h2>
  
    <label>💰 Bill Value </label>
    <input type="text" value={bill} onChange={(e)=> setBill(Number(e.target.value))}/>

    <label>🧑‍🦱 Your Expense </label>
    <input type="text" value={yourExpense} onChange={(e)=> setYourExpense(Number(e.target.value))} />

    <label>🙎 {curFriend}'s expense </label>
    <input type="text" value={friendExpense} disabled />

    <label>🤑 Who is Paying </label>
    <select value={paidBy}  onChange={(e)=> setPaidBy(e.target.value)}>
      <option value='you'>You</option>
      <option value='friend'>{curFriend}</option>
    </select>

     <Button>Split Bill</Button>
  </form>)
}