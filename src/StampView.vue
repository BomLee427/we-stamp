<script setup lang="ts">
import { useRoute } from 'vue-router'
import type { IImageData, IRecord, IStamp, IStampPad, IUser } from '@/model/model.ts'
import { onBeforeMount, type Ref, ref } from 'vue'

/**
 * TODO
 * - Entity CRUD: 스탬프 패드, 스탬프
 * - Routing & Navigation UI: CRUD폼<->스탬프 패드 사이를 오갈수있게
 * - Persist data: json이든 로컬스토리지든 서버든
 */

// region test
const testUser = {
  uid: '0',
  name: 'test',
} as IUser

const testStamp = {
  uid: '0',
  user: testUser,
  image: {
    uid: '0',
    user: testUser,
    url: 'https://placehold.co/50x50',
    path: '',
    alt: 'test',
    alias: 'test',
  } as IImageData,
} as IStamp

const testStampPad = {
  uid: '0',
  slug: 'test',
  title: 'test',
  user: testUser,
  goal: 120,
  perColumn: 12,
  records: [
    {
      uid: Math.random().toString(),
      stamp: testStamp,
      memo: 'test',
    },
  ] as IRecord[],
}
// endregion

// region setup
const route = useRoute()
// endregion

// region property
const uid: string = route.params.uid as string
let row: number = 10

const stampPad: Ref<IStampPad | null> = ref(null)
const stampMemo: Ref<string> = ref('')
const stampImageUrl: Ref<string> = ref('')
// endregion

onBeforeMount(() => {
  stampPad.value = testStampPad
  row = Math.ceil(stampPad.value.goal / (stampPad.value.perColumn ?? 10))
})

function createRecord(): void {
  const newStamp = Object.assign({}, testStamp)
  newStamp.image.url = stampImageUrl.value || 'https://placehold.co/50x50'
  const newRecord = {
    uid: Math.random().toString(),
    stamp: newStamp,
    memo: stampMemo.value,
  } as IRecord
  stampPad.value?.records.push(newRecord)
  stampMemo.value = ''
}

function getRecordImage(record: IRecord): string {
  return record.stamp?.image?.url ?? ''
}
</script>

<template>
  <template v-if="stampPad"> 목표까지 {{ stampPad.goal - stampPad.records.length }}개</template>
  <div style="margin-bottom: 1rem">
    <input type="text" name="memo" placeholder="메모를 입력하세요" v-model="stampMemo" />
    <input type="text" name="image" placeholder="이미지 URL을 입력하세요" v-model="stampImageUrl" />
    <button @click="createRecord()">stamp!</button>
  </div>
  <div>
    <div
      class="stamp-pad"
      v-if="stampPad"
      :style="{ '--row-count': row, '--column-count': stampPad.perColumn }"
    >
      <div class="stamp-pad-cell" v-for="index in stampPad.goal" :key="index">
        <template v-for="record of [stampPad.records[index - 1]]" :key="'record' + index">
          <template v-if="record">
            <span>{{ record.memo }}</span>
            <img v-if="getRecordImage(record)" :src="getRecordImage(record)" alt=""
          /></template>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stamp-pad {
  --column-count: 10;
  --row-count: 10;

  display: inline-grid;
  grid-template-columns: repeat(var(--column-count), 50px);
  grid-template-rows: repeat(var(--row-count), 50px);
  border-top: 1px solid black;
  border-left: 1px solid black;
}

.stamp-pad-cell {
  position: relative;
  width: 50px;
  height: 50px;
  border-right: 1px solid black;
  border-bottom: 1px solid black;

  span {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
  }
}
</style>
