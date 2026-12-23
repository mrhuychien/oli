(() => {
  'use strict';
  const R=OliRules, files='abcdefgh';
  const names={k:'Vua',q:'Hậu',b:'Tượng',n:'Mã',r:'Xe',p:'Tốt'};
  const pieceName=p=>names[p.toLowerCase()];
  const side=p=>p===p.toUpperCase()?'w':'b';
  const color=c=>c==='w'?'trắng':'đen';
  const from=m=>m.slice(0,2), to=m=>m.slice(2,4);
  function describe(pos,m) {
    if (m.length===2) return 'Ô '+m;
    const p=pos.board[from(m)];
    if (/k/i.test(p) && Math.abs(m.charCodeAt(0)-m.charCodeAt(2))===2)
      return 'Nhập thành '+(m[2]==='g'?'gần':'xa')+' · '+from(m)+' → '+to(m);
    const capture=pos.board[to(m)] || (/p/i.test(p) && m[0]!==m[2]);
    return pieceName(p)+' '+from(m)+(capture?' × ':' → ')+to(m)+(m[4]?' = '+pieceName(m[4]):'');
  }
  class Board {
    constructor(el,actions) {
      this.el=el;
      this.actions=actions;
      this.selected='';
      this.cells=[];
      el.innerHTML='<div class="ranks"></div><div class="files"></div><div class="squares" role="group" aria-label="Bàn cờ"></div>';
      const grid=this.grid=el.querySelector('.squares');
      for(let i=0;i<64;i++){
        const cell=document.createElement('button');
        cell.className=(Math.floor(i/8)+i)%2 ? 'sq dark' : 'sq';
        grid.append(cell);
        this.cells.push(cell);
      }
      grid.addEventListener('keydown',e=>{
        if(e.key==='Escape'){this.selected='';this.draw();return}
        const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-8,ArrowDown:8}[e.key];
        if(!delta)return;
        e.preventDefault();
        const i=this.cells.indexOf(e.target);
        if(i<0 || (delta===1 && i%8===7) || (delta===-1 && i%8===0))return;
        const dest=this.cells[i+delta];
        if(dest){this.focus=dest.dataset.square;this.tab();dest.focus({preventScroll:true})}
      });
      grid.addEventListener('click',e=>{
        if(this.suppress && e.detail) return;
        const cell=e.target.closest('.sq');
        if (cell) this.pick(cell.dataset.square);
      });
      // Chạm hai ô trên màn hình nhỏ. Chuột cũng kéo được quân.
      let drag;
      grid.addEventListener('pointerdown',e=>{
        this.suppress=false;
        const cell=e.target.closest('.sq');
        const p=cell?.dataset.unit;
        if (e.pointerType!=='mouse' || e.button || this.locked || this.tap || !p || side(p)!==this.pos.turn) return;
        drag={cell,x:e.clientX,y:e.clientY,id:e.pointerId};
      });
      grid.addEventListener('pointermove',e=>{
        if (!drag || drag.id!==e.pointerId) return;
        const x=e.clientX-drag.x,y=e.clientY-drag.y;
        if (!drag.active && Math.hypot(x,y)>5) {
          drag.active=true;
          grid.setPointerCapture(e.pointerId);
          this.selected=drag.cell.dataset.square;
          this.draw();
          drag.cell.classList.add('drag');
        }
        if(drag.active) drag.cell.style.setProperty('--shift','translate('+x+'px,'+y+'px)');
      });
      const drop=e=>{
        if(!drag)return;
        const {cell,active}=drag;
        drag=null;
        if(!active)return;
        this.suppress=true;
        cell.classList.remove('drag');
        cell.style.removeProperty('--shift');
        const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.sq');
        if(e.type==='pointerup' && target && target!==cell) this.pick(target.dataset.square);
      };
      grid.addEventListener('pointerup',drop);
      grid.addEventListener('pointercancel',drop);
      grid.addEventListener('pointerleave',e=>{if(drag && !drag.active)drag=null});
    }
    paint({pos,flip,last='',hint='',locked=false,tap=false,puzzle=false}) {
      if (pos!==this.pos || locked || flip!==this.flip || hint!==this.hint) this.selected='';
      if (pos!==this.pos || puzzle!==this.puzzle) this.moves=puzzle?[]:R.legal(pos);
      Object.assign(this,{pos,flip,last,hint,locked,tap,puzzle});
      const ranks=flip?'12345678':'87654321', cols=flip?'hgfedcba':files;
      const labels=s=>[...s].map(c=>'<b>'+c+'</b>').join('');
      this.el.querySelector('.ranks').innerHTML=labels(ranks);
      this.el.querySelector('.files').innerHTML=labels(cols);
      this.cells.forEach((c,i)=>{
        const sq=cols[i%8]+ranks[Math.floor(i/8)];
        const p=pos.board[sq] || '';
        c.dataset.square=sq;
        if (c.dataset.unit!==p) {
          c.dataset.unit=p;
          c.innerHTML=OliPiece(p);
        }
      });
      if (!this.focus) this.focus=flip?'e7':'e2';
      this.draw();
    }
    tab() {
      for (const c of this.cells) c.tabIndex=c.dataset.square===this.focus ? 0:-1;
    }
    draw() {
      const {selected,pos,last,hint}=this;
      const targets=this.moves.filter(m=>from(m)===selected).map(to);
      const check=!this.puzzle && R.check(pos);
      this.tab();
      for (const c of this.cells) {
        const s=c.dataset.square,p=pos.board[s];
        const hit=targets.includes(s);
        const danger=check && p && /k/i.test(p) && side(p)===pos.turn;
        const suggested=s===from(hint) || s===to(hint);
        c.setAttribute('aria-label',s+(p?' · '+pieceName(p)+' '+color(side(p)):'')+
          (danger?' · bị chiếu':'')+(hit?' · có thể đi':'')+(suggested?' · gợi ý':''));
        c.setAttribute('aria-pressed',s===selected);
        c.setAttribute('aria-disabled',!!this.locked);
        c.classList.toggle('recent',s===from(last) || s===to(last));
        c.classList.toggle('checked',!!danger);
        c.classList.toggle('hinted',suggested);
        c.classList.toggle('dest',hit);
        c.classList.toggle('capture',hit && !!p);
      }
    }
    pick(s) {
      if (this.locked) return;
      this.focus=s;
      this.tab();
      if (this.tap) return this.actions.play(s);
      const p=this.pos.board[s];
      if (this.selected===s) {this.selected='';this.draw();return}
      if (p && side(p)===this.pos.turn) {
        this.selected=s;
        this.draw();
        const can=this.moves.some(m=>from(m)===s);
        this.actions.warn(can?'':pieceName(p)+' ở '+s+' chưa thể đi. Em thử quân khác nhé.');
        return;
      }
      if (!this.selected) return this.actions.warn('Chọn một quân '+color(this.pos.turn)+' trước, rồi chọn ô muốn đến.');
      const choices=this.moves.filter(m=>m.startsWith(this.selected+s));
      if (!choices.length) {
        this.actions.warn(R.check(this.pos)?'Vua đang bị chiếu. Hãy đưa vua tới nơi an toàn, chắn đường chiếu hoặc bắt quân đang chiếu.':
          'Quân này không thể đến '+s+'. Em thử một ô được đánh dấu nhé.');
        return;
      }
      this.selected='';
      if (choices.length>1) {this.draw();this.actions.promote(choices)}
      else this.actions.play(choices[0]);
    }
  }
  globalThis.OliBoard=Object.assign(Board,{describe,pieceName,color});
})();
