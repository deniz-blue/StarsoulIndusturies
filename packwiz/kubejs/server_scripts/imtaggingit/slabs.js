ServerEvents.tags('block', event => {
    // Block name
    const slabs = [
        "createdieselgenerators:asphalt_slab",
    ]

    slabs.forEach(block => {
        event.add('minecraft:slabs', block)
    })

})