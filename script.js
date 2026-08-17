const modal=document.getElementById("modal");
const title=document.getElementById("modalTitle");
const text=document.getElementById("modalText");
const bar=document.getElementById("bar");
const spinner=document.getElementById("spinner");
const close=document.getElementById("close");
const balanceEl=document.getElementById("balance");
let balance=48750;

function money(n){return "Rs. "+n.toLocaleString("en-LK",{minimumFractionDigits:2,maximumFractionDigits:2})}
function show(){modal.classList.remove("hidden");close.classList.add("hidden");spinner.classList.remove("hidden");bar.style.width="0%"}
function finish(msg){
  spinner.classList.add("hidden");title.textContent="😂 PRANK!";
  text.innerHTML=msg;
  bar.style.width="100%";close.classList.remove("hidden");
}
function progress(messages,done){
  show();let i=0;
  const timer=setInterval(()=>{
    if(i<messages.length){
      title.textContent=messages[i][0];text.textContent=messages[i][1];bar.style.width=messages[i][2]+"%";i++;
    }else{clearInterval(timer);done();}
  },850);
}

document.querySelectorAll(".game").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const reward=Number(btn.dataset.reward);
    progress([
      ["Playing...", "Checking your score", 25],
      ["You won!", money(reward)+" added to your demo balance", 65],
      ["Updating wallet...", "Almost done", 90]
    ],()=>{
      balance+=reward;balanceEl.textContent=money(balance);
      finish("අඩෝ හුත්තෝ 😂<br><br>උඹ රැවටිලා!<br><b>මේක PRANK එකක් බං 🤣</b>");
    });
  });
});

document.getElementById("withdraw").addEventListener("click",()=>{
  progress([
    ["Withdrawal requested", "Preparing your demo payout", 20],
    ["Verifying account...", "Checking demo details", 45],
    ["Connecting...", "Almost there 😈", 72],
    ["Final check...", "Just a second...", 94]
  ],()=>{
    finish("💀 <b>මේ මොනවද බලන්නේ හුත්තෝ?</b><br><br>උඹ හිතුවේ සල්ලි හම්බවෙයි කියලද? 😂<br><br><b>PRANK එකක් බං ❤️</b>");
  });
});

close.addEventListener("click",()=>modal.classList.add("hidden"));
