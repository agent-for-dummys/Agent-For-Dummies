<script setup lang="ts">
import {ref} from 'vue';
import DockerWorkspace from './DockerWorkspace.vue';
import FoundationWorkspace from './FoundationWorkspace.vue';
import type {NavigationState} from './course-navigation';
const emit=defineEmits<{navigation:[state:NavigationState]}>();
const selected=ref('docker-build');
const docker=ref<InstanceType<typeof DockerWorkspace>>();
const foundation=ref<InstanceType<typeof FoundationWorkspace>>();
const completions={docker:[] as string[],foundation:[] as string[]};
const kindOf=(id:string)=>id.startsWith('docker')?'docker':'foundation';
const report=()=>emit('navigation',{selected:selected.value,completed:Object.values(completions).flat()});
function update(kind:'docker'|'foundation',state:NavigationState){
 completions[kind]=state.completed;
 if(kindOf(selected.value)===kind)selected.value=state.selected;
 report();
}
function selectTarget(id:string){
 const workspace={docker:docker.value,foundation:foundation.value}[kindOf(id)];
 if(!workspace?.selectTarget(id))return false;
 selected.value=id;
 report();
 return true;
}
defineExpose({selectTarget});
</script>
<template>
 <DockerWorkspace v-show="selected.startsWith('docker')" ref="docker" @navigation="update('docker',$event)"/>
 <FoundationWorkspace v-show="kindOf(selected)==='foundation'" ref="foundation" @navigation="update('foundation',$event)"/>
</template>
