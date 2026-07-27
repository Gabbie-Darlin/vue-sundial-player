// Import the Vue.js functions
import { ref, computed } from "vue";
// Import the Tracks dataset
import tracksList from "../data/tracks.js";

// Stat: shared singleton across every component
const queue = ref([...tracksList]);
const currentIndex = ref(10);
const isPlaying = ref(false);
const progress = ref(0); // Seconds elapsed in the current track
const volume = ref(0.8);

let tickInterval = null;

export default function usePlayer() {
    const currentTrack = computed(() => queue.value[currentIndex.value]);

    const progressPercent = computed(() => {
        if(!currentTrack.value) return 0;
        return (progress.value / currentTrack.value.duration) * 100;
    });

    const formattedProgress = computed(() => formatTime(progress.value));
    const formattedDuration = computed(() =>
        currentTrack.value ? formatTime(currentTrack.value.duration) : "0:00"
    );

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60).toString().padStart(2, "0");
            return `${m}:${s}`;
    }
}