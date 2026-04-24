/* ============================================================
   SHOWREEL MODAL FUNCTIONALITY
   ============================================================ */

// ── Showreel Modal ───────────────────────────────────────────
function showShowreel() {
  // Create modal
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 10000;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity 0.3s;
  `;
  
  modal.innerHTML = `
    <div style="position: relative; max-width: 90%; max-height: 90%;">
      <button onclick="this.parentElement.parentElement.remove()" style="
        position: absolute; top: -40px; right: 0; background: none; 
        border: none; color: white; font-size: 32px; cursor: pointer;
      ">×</button>
      <div style="
        background: var(--ink); color: white; padding: 60px 40px;
        text-align: center; border-radius: 8px;
      ">
        <h3 style="font-family: 'Bebas Neue'; font-size: 36px; margin-bottom: 20px;">
          CREO SHOWREEL
        </h3>
        <p style="margin-bottom: 30px; color: var(--dust);">
          See how we've transformed Namibian brands with compelling content and strategic digital management.
        </p>
        <div style="
          background: #000; height: 400px; display: flex; align-items: center; justify-content: center;
          border-radius: 4px; margin-bottom: 30px;
        ">
          <p style="color: var(--ember); font-size: 18px;">
            🎬 Showreel Video Coming Soon
          </p>
        </div>
        <a href="pages/portfolio.html" class="btn-ember" style="display: inline-block;">
          View Our Work Instead →
        </a>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.style.opacity = '1', 10);
}
