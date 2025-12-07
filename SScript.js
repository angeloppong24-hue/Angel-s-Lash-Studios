* {
display: grid;
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
gap: 2rem;
}




.service-box {
background: #fafafa;
border-radius: 10px;
padding: 2rem;
box-shadow: 0 4px 10px rgba(0,0,0,0.05);
border: 1px solid #eee;
transition: 0.3s ease;
}




.service-box:hover {
transform: translateY(-5px);
}




.service-box h3 {
margin-bottom: 1rem;
font-size: 1.4rem;
}




/* Gallery */
.gallery {
display: grid;
grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
gap: 1.5rem;
}




.gallery img {
width: 100%;
border-radius: 10px;
box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}




/* Contact */
.contact-info p {
margin-bottom: 0.7rem;
font-size: 1.1rem;
}




/* Footer */
footer {
background: #000;
color: white;
text-align: center;
padding: 1.5rem 0;
margin-top: 4rem;
font-size: 0.9rem;
}