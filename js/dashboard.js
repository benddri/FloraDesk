export function afficherDashboard(plants){
    const totalReferences = plants.length
    document.getElementById('total-references').textContent= totalReferences
    const totalQuantite=plants.reduce((total,plant)=>{
        return total+plant.quantity
    },0)
    document.getElementById('total-quantite').textContent=totalQuantite
    const totalDuStock=plants.reduce((total,plant)=>{
        return total+(plant.quantity * plant.price)
    },0)
    document.getElementById('total-du-stock').textContent=`${totalDuStock} DH`
    }
    
