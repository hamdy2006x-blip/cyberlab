// Sidebar icon colors
function updateSidebarIcons(){
    const body=document.body;
    const icons=document.querySelectorAll('.sidebar a i');
    const isLight=body.classList.contains('light-bg');
    icons.forEach(icon=>{ icon.style.color=isLight?'#000':'#fff'; });
}
updateSidebarIcons();

// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('formResponse').innerText="Message sent! We'll reply soon.";
    this.reset();
});

// AI Chat
const chatBox=document.getElementById('chatBox');
const chatInput=document.getElementById('chatInput');
const chatSend=document.getElementById('chatSend');

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', function(e){ if(e.key==='Enter') sendMessage(); });

function sendMessage(){
    const msg=chatInput.value.trim();
    if(msg==='') return;
    const userDiv=document.createElement('div'); userDiv.textContent="You: "+msg; userDiv.style.marginBottom="8px";
    chatBox.appendChild(userDiv);

    const botDiv=document.createElement('div'); botDiv.textContent="AI: "+getAIResponse(msg);
    botDiv.style.marginBottom="8px"; botDiv.style.color="#8a2be2";
    chatBox.appendChild(botDiv);

    chatBox.scrollTop=chatBox.scrollHeight;
    chatInput.value="";
}

// Simulated AI responses
function getAIResponse(msg){
    const responses=[
        "Interesting! Tell me more.",
        "I see. How does that make you feel?",
        "Can you explain that differently?",
        "That's cool! What else?",
        "I understand. Do you want advice on this?"
    ];
    return responses[Math.floor(Math.random()*responses.length)];
}