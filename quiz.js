function initQuiz(){
  const qna=[
    {q:"Apa warna favorit Nabilla?",a:"Pink"},
    {q:"Tanggal lahir Nabilla?",a:"7 September 2005"},
    {q:"Siapa yang paling sayang Nabilla?",a:"Hardi"},
    {q:"Apa makanan favoritmu?",a:"(isi sendiri hehe)"},
    {q:"Kalau dipisahkan jarak, disatukan oleh?",a:"Akad"}
  ];
  let div=document.getElementById('quiz');div.innerHTML="";
  qna.forEach(item=>{
    let p=document.createElement('p');p.innerText=item.q;
    let inp=document.createElement('input');
    inp.onchange=()=>{if(inp.value.toLowerCase()==item.a.toLowerCase()){inp.style.background='lightgreen';}else{inp.style.background='pink';}};
    div.appendChild(p);div.appendChild(inp);
  });
}
