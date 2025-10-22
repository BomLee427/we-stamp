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
  goal: 50,
  column: 10,
  row: 5,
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
const stampPad: Ref<IStampPad | null> = ref(null)
const stampMemo: Ref<string> = ref('')
const stampImageUrl: Ref<string> = ref('')
// endregion

onBeforeMount(() => {
  stampPad.value = testStampPad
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

function getRecord(row: number, col: number): IRecord | null {
  row = row - 1
  col = col - 1
  const colPerRow = stampPad.value?.column ?? 0
  const index = row * colPerRow + col
  return stampPad.value?.records[index] ?? null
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
<!-- TODO display: grid로 -->
    <div class="stamp-pad" v-if="stampPad">
      <div class="stamp-pad-row" v-for="row in stampPad.row" :key="row">
        <div class="stamp-pad-cell" v-for="col in stampPad.column" :key="col">
          <template v-if="getRecord(row, col)">
            <span>{{ getRecord(row, col).memo }}</span>
            <img v-if="getRecordImage(getRecord(row, col))" :src="getRecordImage(getRecord(row, col))" alt="" />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stamp-pad {
  display: inline-flex;
  flex-direction: column;
  border-top: 1px solid black;
  border-left: 1px solid black;
}

.stamp-pad-row {
  display: flex;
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
