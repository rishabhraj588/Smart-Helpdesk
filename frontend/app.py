import streamlit as st
from api.backend_bridge import process_query
from pathlib import Path
import time

# Load CSS files
base = Path(__file__).parent
for css in ["styles.css", "animations.css", "interactions.css"]:
    with open(base / css) as f:
        st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

st.set_page_config(
    page_title="Smart Helpdesk Agent",
    page_icon="🤖",
    layout="centered"
)

# Theme toggle
theme = st.toggle("🌗 Dark / Light Mode", value=True)

if not theme:
    st.markdown("<style>body{background:#f5f5f7;color:black;}</style>", unsafe_allow_html=True)

st.markdown("""
<div class="ios-container">
    <div class="ios-card floating">
        <h1>🤖 Smart Helpdesk</h1>
        <p class="subtitle">iOS-Style AI Support System</p>
    </div>
</div>
""", unsafe_allow_html=True)

query = st.text_input("Ask your issue", placeholder="e.g. Wi-Fi not working…")

if st.button("✨ Get Solution"):
    if query:
        with st.spinner("🤖 Thinking..."):
            time.sleep(1)
            response = process_query(query)

        st.markdown(f"""
        <div class="ios-card response expand collapsible">
            <div class="card-header">
                <h3>💡 Solution</h3>
                <span class="minimize">—</span>
            </div>
            <p class="typing">{response}</p>
        </div>
        """, unsafe_allow_html=True)