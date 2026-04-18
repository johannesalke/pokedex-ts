



export type CacheEntry<T> = {
    createdAt: number
    val: T

}


export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    add<T>(key: string, value: T) {
        let entry: CacheEntry<T> = { createdAt: Date.now(), val: value }
        this.#cache.set(key, entry)
    }
    get<T>(key: string): T | undefined {
        let entry = this.#cache.get(key)
        if (entry === undefined) {
            //console.log("This value does not exist\n")
            return undefined
        }
        return entry.val

    }

    #reap() {
        for (let [key, entry] of this.#cache) {
            if (entry.createdAt < Date.now() - this.#interval) {
                this.#cache.delete(key)
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval)
    }
    constructor(cacheClearInterval: number) {
        this.#interval = cacheClearInterval
        this.#startReapLoop()
    }
    stopReapLoop() {
        clearInterval(this.#reapIntervalId)
        this.#reapIntervalId = undefined

    }



}   