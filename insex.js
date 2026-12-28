const notes = [
    { Id: 1, name: 'ahmad' },
    { Id: 2, name: 'ahmad' },
    { Id: 3, name: 'ahmad' }
];

function updateById(id, n) {
    return notes.map(user => {
        if (user.Id === id) {
            return { ...user, name: n };
        }
        return user;
    });
}

console.log(updateById(2, 'daoud'));
 
 