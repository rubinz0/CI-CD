function validateTitle(title) {
  if (typeof title !== 'string' || !title.trim()) {
    const error = new Error('title debe ser texto no vacío');
    error.status = 400;
    throw error;
  }
  return title.trim();
}
function createService(repository) {
  return {
    list: () => repository.list(),
    async create(data) {
      const title = validateTitle(data?.title);
      return repository.create({ title, done: false });
    },
    async complete(id) {
      const updated = await repository.complete(Number(id));
      if (!updated) {
        const error = new Error('Tarea no encontrada');
        error.status = 404;
        throw error;
      }
      return updated;
    },
  };
}
const sinUsar = 0;
module.exports = { validateTitle, createService };
    integration:
      needs: quality
      runs-on: ubuntu-latest
      timeout-minutes: 20
      steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run coverage
      - name: Actualizar cobertura codigo
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: coverage/
      # TODO: ejecutar npm run coverage
      # TODO: guardar coverage/ usando actions/upload-artifact@v4
      # TODO: que el artefacto se guarde incluso si las pruebas fallan