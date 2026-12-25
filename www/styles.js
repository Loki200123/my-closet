// n name, p palette, fit preferred fits, k favourite types, pat print tolerance 0-1, lay ideal number of tops, bot/shoe what to look for, tip
const STYLES=[
['Streetwear',['#1b1b1d','#8b8c8e','#f2f1ec','#2447b8','#7c7d2c'],'baggy boxy','hoodie tee jacket knit',.8,2,'baggy washed-black jeans or cargos','chunky white or grey sneakers','Go big on top and bottom, then let one piece be loud.'],
['Japanese casual',['#c9c3b2','#7d7f57','#30395a','#8c8074','#f1ede2'],'boxy baggy','shirt knit jacket polo',.7,2,'wide cropped trousers in olive or navy','suede clogs or plain canvas shoes','Boxy tops over wide, slightly short pants. Let layers show at the collar and hem.'],
['Minimal',['#f4f2ec','#c8c6bf','#8a8883','#3a3a3b','#121213'],'regular boxy','tee knit shirt',.1,2,'straight charcoal or cream trousers','plain white leather sneakers','Two or three quiet colors. The fit does the talking.']
].map(([n,p,fit,k,pat,lay,bot,shoe,tip])=>({n,p,fit:fit.split(' '),k:k.split(' '),pat,lay,bot,shoe,tip}));
