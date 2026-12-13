<script setup lang="ts">
// Support is a person on the team, reached from inside the program. The chat
// beside it is a drawing with an invented name, hidden from screen readers.
// No response time is shown: it is not measured.
const c = useCopy()
const s = computed(() => c('home.v2.support'))
</script>

<template>
  <section id="soporte" class="hs-support" aria-labelledby="soporte-h">
    <div class="wrap hs-split">
      <div class="hs-panel__text">
        <p class="hs-eyebrow">{{ s.label }}</p>
        <h2 id="soporte-h" class="hs-h2">{{ s.h2 }}</h2>
        <p class="hs-p">{{ s.text }}</p>
      </div>
      <div class="hs-chat" aria-hidden="true">
        <div class="hs-chat__head"><span class="hs-chat__logo">QF</span>{{ s.chat.name }}<span class="hs-chat__now">{{ s.chat.now }}</span></div>
        <p class="hs-chat__me">{{ s.chat.msgs[0] }}</p>
        <p class="hs-chat__them">{{ s.chat.msgs[1] }}</p>
        <p class="hs-chat__me">{{ s.chat.msgs[2] }}</p>
      </div>
    </div>
  </section>
</template>
