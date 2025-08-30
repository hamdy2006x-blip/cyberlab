// Sidebar icon color adjustment based on background
function updateSidebarIcons(){
    const body=document.body;
    const icons=document.querySelectorAll('.sidebar a i');
    const isLight=body.style.background.includes('fc'); 
    icons.forEach(icon=>{ icon.style.color=isLight?'#000':'#fff'; });
}
updateSidebarIcons();