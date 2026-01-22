<template>
  <v-container class="py-10">
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card class="pa-6 app-card" elevation="6">

          <h1 class="text-h4 font-weight-bold app-title mb-2">
            Hi, I’m Pukky 👋
          </h1>

          <p class="text-subtitle-1 app-subtitle mb-6">
            Frontend Developer
          </p>

          <!-- Toggle Buttons -->
          <div class="app-toggle mb-4">
            <v-btn-toggle
              v-model="selected"
              mandatory
              rounded="xl"
            >
              <v-btn value="identity">ตัวตน</v-btn>
              <v-btn value="anime">อนิเมะ</v-btn>
              <v-btn value="hobby">เวลาว่าง</v-btn>
            </v-btn-toggle>
          </div>

          <!-- Content -->
          <div class="app-content">
            <div v-if="selected === 'identity'">
              <p>
              rrrrrrrrrrr
              </p>
            </div>

            <div v-else-if="selected === 'anime'">
              <p>อนิเมะที่ปุ๊กชอบ:</p>
              <ul>
                <li>Slice of Life</li>
                <li>Romance / Feel good</li>
              </ul>
            </div>

            <div v-else>
              <p>เวลาว่างปุ๊กชอบ:</p>
              <ul>
                <li>ออกแบบ UI</li>
                <li>ดูอนิเมะ ฟังเพลง</li>
                <li>คิดไอเดียโปรเจกต์ใหม่ ๆ</li>
              </ul>
            </div>
          </div>

        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const selected = ref('identity')
</script>

<style lang="scss">
@use '@/assets/style/about.scss';
</style>