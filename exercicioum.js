export default{
    name: 'exercicioum',
    props: {
        src: {
            type: String,
            required: true
        },
        alt:{
            type: String,
            required: false,
            default: 'Default alt text'
        }
    },
    methods:{
      show(){
        
        this.isVisible = true;
      }  
    },
    data(){
        return {
            isVisible: false
        }
    },
    template: `
        <div v-show="isVisible">
            <img :src="src" :alt="alt" />
        </div>
        <button @click="show">Show</button>
    `
}